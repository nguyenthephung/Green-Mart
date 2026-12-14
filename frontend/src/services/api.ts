import { API_BASE_URL } from '../config/appConfig';

// Types
export interface LoginData {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  phone: string;
  password: string;
  address?: string;
  dateOfBirth?: string;
  gender?: 'male' | 'female' | 'other';
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: string;
  status: string;
  isVerified: boolean;
  avatar?: string;
  address?: string;
  dateOfBirth?: string;
  gender?: string;
  joinDate: string;
  lastLogin?: string;
  totalOrders: number;
  totalSpent: number;
  vouchers?: { [voucherId: string]: number };
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data?: T;
  errors?: Record<string, string>;
  isGuest?: boolean;
  requireLogin?: boolean;
}

export interface AuthResponse {
  user: User;
  token: string;
}

// Deduplicate concurrent identical GET requests (prevents duplicate mount fetches)
const inFlightGets = new Map<string, Promise<ApiResponse<any>>>();

const DEFAULT_TIMEOUT_MS = 25000;
const RETRYABLE_STATUSES = new Set([502, 503, 504]);

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

async function fetchWithTimeoutAndRetry(
  url: string,
  config: RequestInit,
  maxRetries: number
): Promise<Response> {
  let lastError: any;

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), DEFAULT_TIMEOUT_MS);

    try {
      const response = await fetch(url, {
        ...config,
        signal: controller.signal,
      });
      clearTimeout(timer);

      if (RETRYABLE_STATUSES.has(response.status) && attempt < maxRetries) {
        await sleep(1000 * (attempt + 1));
        continue;
      }

      return response;
    } catch (err: any) {
      clearTimeout(timer);
      lastError = err;

      if (attempt < maxRetries) {
        await sleep(1000 * (attempt + 1));
        continue;
      }
    }
  }

  throw lastError;
}

// Resilient HTTP client utility
export const apiClient = async <T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> => {
  const normalizedEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  const url = `${API_BASE_URL}${normalizedEndpoint}`;
  const method = (options.method || 'GET').toUpperCase();

  const token = localStorage.getItem('token');
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...((options.headers as Record<string, string>) || {}),
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const config: RequestInit = {
    ...options,
    method,
    headers,
  };

  const executeRequest = async (): Promise<ApiResponse<T>> => {
    try {
      // Automatically retry GET requests up to 2 times for Render cold-start resilience
      const response = await fetchWithTimeoutAndRetry(url, config, method === 'GET' ? 2 : 0);
      const contentType = response.headers.get('content-type');

      let data: any;
      if (contentType && contentType.includes('application/json')) {
        const text = await response.text();
        if (text) {
          try {
            data = JSON.parse(text);
          } catch {
            throw new Error('Máy chủ trả về dữ liệu không hợp lệ.');
          }
        } else {
          data = { success: false, message: 'Máy chủ không trả về dữ liệu.' };
        }
      } else {
        const text = await response.text();
        data = {
          success: response.ok,
          message: response.ok ? 'Thành công' : text || 'Lỗi máy chủ',
          data: null,
        };
      }

      // Handle 401 Unauthorized - Token expired or invalid
      if (!response.ok && response.status === 401) {
        tokenManager.remove();

        const currentPath = window.location.pathname;
        const publicPaths = [
          '/home',
          '/login',
          '/register',
          '/about',
          '/policy',
          '/category',
          '/productdetail',
          '/search',
          '/flash-sale',
          '/mycart',
          '/guest-checkout',
          '/guest-order-success',
        ];
        const isPublicPath =
          currentPath === '/' || publicPaths.some(path => currentPath.startsWith(path));

        if (!isPublicPath) {
          try {
            const { useUserStore } = await import('../stores/useUserStore');
            useUserStore.getState().setUser(null);
          } catch {
            // ignore
          }
          window.location.href = '/login';
        }

        throw new Error(data.message || 'Phiên đăng nhập đã hết hạn.');
      }

      if (!response.ok) {
        throw new Error(data.message || `HTTP ${response.status}: ${response.statusText}`);
      }
      return data;
    } catch (error: any) {
      if (error?.name === 'AbortError') {
        throw new Error('Máy chủ phản hồi quá thời gian chờ. Vui lòng thử lại sau giây lát.');
      }
      if (error?.name === 'TypeError' && String(error?.message).includes('fetch')) {
        throw new Error('Không thể kết nối tới máy chủ API. Vui lòng kiểm tra kết nối hoặc CORS.');
      }
      throw error;
    }
  };

  if (method === 'GET') {
    const dedupeKey = `${token || 'anon'}:${url}`;
    const existing = inFlightGets.get(dedupeKey);
    if (existing) {
      return existing as Promise<ApiResponse<T>>;
    }
    const promise = executeRequest().finally(() => {
      inFlightGets.delete(dedupeKey);
    });
    inFlightGets.set(dedupeKey, promise);
    return promise;
  }

  return executeRequest();
};

// Auth API functions
export const authAPI = {
  register: async (userData: RegisterData): Promise<ApiResponse<AuthResponse>> => {
    return apiClient<AuthResponse>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  },

  login: async (credentials: LoginData): Promise<ApiResponse<AuthResponse>> => {
    return apiClient<AuthResponse>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
  },

  getProfile: async (): Promise<ApiResponse<User>> => {
    return apiClient<User>('/auth/profile');
  },

  logout: async (): Promise<ApiResponse<null>> => {
    return apiClient<null>('/auth/logout', {
      method: 'POST',
    });
  },

  updateProfile: async (data: any): Promise<ApiResponse<User>> => {
    return apiClient<User>('/auth/profile', {
      method: 'PATCH',
      body: JSON.stringify(data),
    });
  },
};

// Token management
export const tokenManager = {
  get: () => localStorage.getItem('token'),
  set: (token: string) => localStorage.setItem('token', token),
  remove: () => localStorage.removeItem('token'),
  exists: () => !!localStorage.getItem('token'),
};
