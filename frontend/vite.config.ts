import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'path';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
  },
  server: {
    hmr: {
      overlay: false,
    },
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
        secure: false,
      },
    },
    headers: {
      'X-Frame-Options': 'DENY',
      'X-Content-Type-Options': 'nosniff',
    },
  },
  build: {
    minify: 'esbuild',
    target: 'es2020',

    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('recharts') || id.includes('d3-')) {
              return 'charts';
            }
            if (id.includes('react-custom-roulette')) {
              return 'roulette';
            }
            if (
              id.includes('lucide-react') ||
              id.includes('@heroicons/react') ||
              id.includes('react-icons')
            ) {
              return 'icons';
            }
            if (id.includes('react-router')) {
              return 'router';
            }
            if (id.includes('zustand') || id.includes('axios')) {
              return 'utils';
            }
          }
          return undefined;
        },
        assetFileNames: assetInfo => {
          const info = assetInfo.name?.split('.') ?? [];
          const extType = info[info.length - 1];
          if (/png|jpe?g|svg|gif|tiff|bmp|ico/i.test(extType ?? '')) {
            return 'assets/images/[name]-[hash][extname]';
          }
          if (/css/i.test(extType ?? '')) {
            return 'assets/css/[name]-[hash][extname]';
          }
          return 'assets/[name]-[hash][extname]';
        },
        chunkFileNames: 'assets/js/[name]-[hash].js',
        entryFileNames: 'assets/js/[name]-[hash].js',
      },
      treeshake: {
        preset: 'recommended',
      },
    },

    sourcemap: process.env.NODE_ENV !== 'production',
    reportCompressedSize: true,
    chunkSizeWarningLimit: 600,
  },

  envPrefix: ['VITE_'],
  define: {
    __APP_VERSION__: JSON.stringify(process.env.npm_package_version),
  },
});
