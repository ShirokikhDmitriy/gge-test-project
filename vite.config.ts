import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const src = fileURLToPath(new URL('./src', import.meta.url));

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      // Алиасы на каждый слой Feature-Sliced Design
      '@app': `${src}/app`,
      '@pages': `${src}/pages`,
      '@widgets': `${src}/widgets`,
      '@features': `${src}/features`,
      '@shared': `${src}/shared`,
      // Общий алиас на всю папку src
      '@': src,
    },
  },
  server: {
    port: 5173,
    open: true,
  },
});
