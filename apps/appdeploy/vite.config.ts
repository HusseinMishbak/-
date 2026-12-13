import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';

const ciAliases = process.env.UR_CI_APPDEPLOY_STUB === 'true'
  ? {
      '@appdeploy/client': fileURLToPath(new URL('./src/ci/appdeployClientStub.ts', import.meta.url)),
    }
  : undefined;

export default defineConfig({
  plugins: [react()],
  resolve: ciAliases ? { alias: ciAliases } : undefined,
  base: './',
  build: {
    outDir: process.env.APPDEPLOY_VITE_OUT_DIR || 'dist',
    sourcemap:
      process.env.APPDEPLOY_VITE_SOURCEMAP === 'hidden' ? 'hidden' : false,
    // Vite 8 uses Rolldown. Keep framework/runtime and icon code cacheable
    // independently instead of combining every dependency into one vendor file.
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: 'react-vendor',
              test: /node_modules[\\/](react|react-dom|scheduler)[\\/]/,
              priority: 30,
            },
            {
              name: 'icons-vendor',
              test: /node_modules[\\/]lucide-react[\\/]/,
              priority: 20,
            },
            {
              name: 'vendor',
              test: /node_modules/,
              priority: 10,
            },
          ],
        },
      },
    },
  },
});
