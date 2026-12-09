import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  base: '/almacen-enzo1/',
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        mercaderia: resolve(__dirname, 'mercaderia.html'),
      },
    },
  },
});