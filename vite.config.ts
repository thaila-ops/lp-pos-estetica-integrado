import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],

  base: '/estetica/',

  server: {
    port: 3000,
    open: true,
  },

  preview: {
    port: 4173,
    allowedHosts: [
      'engulf-crinkly-episode.ngrok-free.dev',
    ],
  },
});