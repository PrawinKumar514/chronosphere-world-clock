import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
    plugins: [react()],

    server: {
        host: true,
        port: 3000,
        open: true,
    },

    preview: {
        host: true,
        port: 4173,
    },

    build: {
        target: 'esnext',
        sourcemap: false,
        minify: 'esbuild',

        rollupOptions: {
            output: {
                manualChunks: {
                    react: [
                        'react',
                        'react-dom',
                        'react-router-dom',
                    ],

                    animation: [
                        'framer-motion',
                    ],

                    icons: [
                        'react-icons',
                    ],
                },
            },
        },

        chunkSizeWarningLimit: 1000,
    },
});