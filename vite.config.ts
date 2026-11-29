/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  test: {
    // Command modules touch window/localStorage at import time.
    environment: 'jsdom',
  },
});
