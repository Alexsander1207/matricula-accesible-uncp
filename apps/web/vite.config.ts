import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { mediapipe } from './pwa/mediapipePlugin';
import { serviceWorker } from './pwa/serviceWorkerPlugin';

export default defineConfig({
  plugins: [react(), mediapipe(), serviceWorker()],
  build: { target: 'es2022', sourcemap: true },
});
