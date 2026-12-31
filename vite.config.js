import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';
const file = (path) => fileURLToPath(new URL(path, import.meta.url));
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        home: file('./index.html'),
        resume: file('./resume.html'),
        coastalguard: file('./projects/coastalguard/index.html'),
        edusphere: file('./projects/edusphere/index.html'),
        creatorCommerce: file('./projects/creator-commerce/index.html'),
      },
    },
  },
});
