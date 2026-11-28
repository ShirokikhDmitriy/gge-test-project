import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const src = fileURLToPath(new URL('./src', import.meta.url));
const usePolling = process.env.VITE_USE_POLLING === 'true';

export default defineConfig({
    plugins: [react()],
    resolve: {
        alias: {
            '@app': `${src}/app`,
            '@pages': `${src}/pages`,
            '@widgets': `${src}/widgets`,
            '@features': `${src}/features`,
            '@shared': `${src}/shared`,
            '@': src,
        },
    },
    server: {
        port: 5173,
        open: false,
        watch: usePolling ? { usePolling: true, interval: 300 } : undefined,
    },
});
