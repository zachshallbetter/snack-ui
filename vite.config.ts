import path from 'path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  server: {
    port: 3333,
    host: '0.0.0.0',
  },
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.'),
    }
  },
  build: {
    // Output directory
    outDir: 'dist',
    // Generate source maps for production (optional, set to false for smaller builds)
    sourcemap: false,
    // Minification
    minify: 'esbuild',
    // Chunk size warning limit
    chunkSizeWarningLimit: 1000,
    // Rollup options for code splitting
    rollupOptions: {
      output: {
        // Manual chunk splitting for better caching
        manualChunks: {
          // Vendor chunks
          'react-vendor': ['react', 'react-dom'],
          // UI components chunk
          'ui-components': [
            './components/ui/Card',
            './components/ui/Surface',
            './components/ui/Container',
            './components/ui/Modal',
          ],
          // Hooks chunk
          'hooks': [
            './hooks/useTilt',
            './hooks/useParticles',
            './hooks/useMagnetic',
            './hooks/useBlobAnimation',
            './hooks/useVerticalMorph',
          ],
        },
        // Naming pattern for chunks
        chunkFileNames: 'assets/js/[name]-[hash].js',
        entryFileNames: 'assets/js/[name]-[hash].js',
        assetFileNames: 'assets/[ext]/[name]-[hash].[ext]',
      },
    },
    // Target modern browsers for smaller bundle
    target: 'esnext',
    // CSS code splitting
    cssCodeSplit: true,
  },
});
