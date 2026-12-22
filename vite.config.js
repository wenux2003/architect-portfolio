import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Normal build: the site lives at the root of a domain (example.lk/).
// Hash build (VITE_HASH_ROUTER=1): works from any folder, with links like /#/projects.
export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_HASH_ROUTER ? './' : '/',
});
