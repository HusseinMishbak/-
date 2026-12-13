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
    rollupOptions: {
      maxParallelFileOps: 128,
      output: {
        // فصل مكتبات React في ملف مستقل يُخزَّن مؤقتاً ولا يُعاد تحميله مع كل تحديث للمحتوى
        manualChunks(id: string) {
          if (id.includes('node_modules')) return 'vendor';
          return undefined;
        },
      },
    },
  },
});
