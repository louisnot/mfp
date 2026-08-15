import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
// base must match the GitHub Pages sub-path: the repo is `louisnot/mfp`,
// so the site is served from https://louisnot.github.io/mfp/
export default defineConfig({
  base: '/mfp/',
  plugins: [react()],
});
