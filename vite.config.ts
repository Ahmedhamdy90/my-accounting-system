
import { defineConfig } from 'vite';
import angular from '@analogjs/vite-plugin-angular';

export default defineConfig({
  plugins: [angular()],
  base: './', 
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    target: 'es2020'
  },
  resolve: {
    mainFields: ['module']
  }
});
