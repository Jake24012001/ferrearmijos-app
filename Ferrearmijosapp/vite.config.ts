import { defineConfig } from 'vite';

export default defineConfig({
  server: {
    host: true, // Escucha en 0.0.0.0 para poder acceder desde el teléfono móvil
    port: 5173,
  },
});
