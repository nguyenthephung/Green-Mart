import 'module-alias/register';
import express, { Request, Response, NextFunction } from 'express';
import cors, { CorsOptions } from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import connectDB from '@/config/database';
import routes from '@/routes';
import { startFlashSaleStatusUpdater } from '@/services/flashSaleScheduler';

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 5000;

// Trust Render / Cloudflare reverse proxy for accurate client IP
app.set('trust proxy', 1);
app.disable('x-powered-by');

// Build whitelist of allowed origins (static + dynamic env vars)
const defaultAllowedOrigins = [
  'https://greenmart.thephung.io.vn',
  'https://www.greenmart.thephung.io.vn',
  'https://greenmart-web-4385e.web.app',
  'https://greenmart-web-4385e.firebaseapp.com',
  'http://localhost:5173',
  'http://localhost:4173',
  'http://127.0.0.1:5173',
];

const envOrigins = [
  process.env.FRONTEND_URL,
  ...(process.env.CORS_ORIGINS ? process.env.CORS_ORIGINS.split(',') : []),
]
  .map(o => o?.trim().replace(/\/+$/, ''))
  .filter((o): o is string => Boolean(o));

const allowedOriginsSet = new Set<string>([...defaultAllowedOrigins, ...envOrigins]);

function isOriginAllowed(origin: string): boolean {
  const normalized = origin.trim().replace(/\/+$/, '');
  if (allowedOriginsSet.has(normalized)) return true;

  // Also allow HTTPS subdomains under thephung.io.vn for staging/previews
  try {
    const parsed = new URL(normalized);
    if (
      parsed.protocol === 'https:' &&
      (parsed.hostname === 'thephung.io.vn' || parsed.hostname.endsWith('.thephung.io.vn'))
    ) {
      return true;
    }
  } catch {
    return false;
  }

  return false;
}

class CorsForbiddenError extends Error {
  statusCode = 403;
  constructor(origin: string) {
    super(`Origin "${origin}" is not allowed by CORS policy`);
    this.name = 'CorsForbiddenError';
  }
}

const corsOptions: CorsOptions = {
  origin: (origin, callback) => {
    // Allow server-to-server, health checks, mobile apps, curl
    if (!origin) return callback(null, true);
    if (isOriginAllowed(origin)) {
      return callback(null, true);
    }
    return callback(new CorsForbiddenError(origin));
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With', 'Accept'],
  maxAge: 86400, // Cache preflight OPTIONS for 24 hours to eliminate double-RTT latency
};

// Security headers middleware
app.use((_req: Request, res: Response, next: NextFunction) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), payment=()');
  next();
});

app.use(cors(corsOptions));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));

// Lightweight in-memory IP rate limiter for sensitive /api/auth endpoints
const authRateMap = new Map<string, { count: number; resetAt: number }>();
const AUTH_WINDOW_MS = Number(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000;
const AUTH_MAX_REQ = Number(process.env.RATE_LIMIT_MAX_REQUESTS) || 120;

setInterval(() => {
  const now = Date.now();
  for (const [ip, entry] of authRateMap.entries()) {
    if (entry.resetAt <= now) authRateMap.delete(ip);
  }
}, 5 * 60 * 1000).unref();

app.use('/api/auth', (req: Request, res: Response, next: NextFunction) => {
  // Only rate-limit mutation endpoints (login, register, forgot-password, otp)
  if (req.method === 'GET' || req.method === 'OPTIONS') return next();

  const ip = req.ip || req.socket.remoteAddress || 'unknown';
  const now = Date.now();
  const current = authRateMap.get(ip);

  if (!current || current.resetAt <= now) {
    authRateMap.set(ip, { count: 1, resetAt: now + AUTH_WINDOW_MS });
    return next();
  }

  current.count += 1;
  if (current.count > AUTH_MAX_REQ) {
    res.status(429).json({
      success: false,
      message: 'Quá nhiều yêu cầu xác thực. Vui lòng thử lại sau ít phút.',
    });
    return;
  }

  next();
});

app.get('/', (_req: Request, res: Response) => {
  res.json({
    success: true,
    service: 'GreenMart API',
    status: 'running',
  });
});

// Health check route
app.get('/api/health', (_req: Request, res: Response) => {
  const dbStatus = mongoose.connection.readyState;
  const dbStatusMap: Record<number, string> = {
    0: 'disconnected',
    1: 'connected',
    2: 'connecting',
    3: 'disconnecting',
  };

  res.json({
    success: true,
    message: 'GreenMart API is healthy',
    timestamp: new Date().toISOString(),
    version: '1.1.0',
    database: {
      status: dbStatusMap[dbStatus] || 'unknown',
      connected: dbStatus === 1,
    },
  });
});

// Mount API routes ONCE
app.use('/api', routes);

// 404 JSON fallback for unknown routes
app.use((req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    message: `Không tìm thấy đường dẫn ${req.method} ${req.originalUrl}`,
  });
});

// Global error handler (never leak raw HTML stack traces in production)
app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
  const statusCode = err instanceof CorsForbiddenError ? 403 : Number(err?.statusCode || err?.status) || 500;
  if (statusCode >= 500) {
    console.error('[API Error]:', err);
  }
  res.status(statusCode).json({
    success: false,
    message:
      err instanceof CorsForbiddenError
        ? err.message
        : statusCode === 500 && process.env.NODE_ENV === 'production'
          ? 'Lỗi máy chủ nội bộ. Vui lòng thử lại sau.'
          : err?.message || 'Đã xảy ra lỗi không xác định.',
  });
});

// Single clean startup lifecycle with graceful shutdown
const startServer = async () => {
  await connectDB();

  const server = app.listen(PORT, () => {
    console.log(`GreenMart API listening on port ${PORT}`);
    console.log(`Allowed CORS origins:`, Array.from(allowedOriginsSet));
    startFlashSaleStatusUpdater();
  });

  const shutdown = async (signal: string) => {
    console.log(`Received ${signal}, shutting down gracefully...`);
    server.close(async () => {
      await mongoose.connection.close().catch(() => {});
      process.exit(0);
    });
  };

  process.on('SIGTERM', () => shutdown('SIGTERM'));
  process.on('SIGINT', () => shutdown('SIGINT'));
};

startServer().catch(err => {
  console.error('Fatal startup error:', err);
  process.exit(1);
});
