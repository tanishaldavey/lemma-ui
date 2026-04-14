import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import stylexPlugin from '@stylexjs/unplugin';

export default defineConfig({
  plugins: [
    react(),
    stylexPlugin.vite({
      dev: process.env.NODE_ENV !== 'production',
    }),
    
  ],
  test: {
    environment: 'jsdom', 
    globals: true,        
  },
});