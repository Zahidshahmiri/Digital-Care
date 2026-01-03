import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    outDir: 'dist',
    lib: {
      entry: {
        index: path.resolve(__dirname, 'src/index.tsx'),
        webComponent: path.resolve(__dirname, 'src/webComponent.ts'),
      },
      name: 'AnimatedForm',
      formats: ['es', 'umd'],
      fileName: (format, entryName) => {
        if (entryName === 'webComponent') {
          return `animated-form.${format}.js`;
        }
        return `${entryName}.${format}.js`;
      },
    },
    rollupOptions: {
      external: ['react', 'react-dom'],
      output: {
        globals: {
          react: 'React',
          'react-dom': 'ReactDOM',
        },
        assetFileNames: (assetInfo) => {
          if (assetInfo.name === 'style.css') {
            return 'animated-form.css';
          }
          return assetInfo.name || 'asset';
        },
      },
    },
    sourcemap: true,
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: false,
        pure_funcs: ['console.log'],
      },
    },
  },
  optimizeDeps: {
    include: ['@rive-app/react-canvas', 'framer-motion'],
  },
})
