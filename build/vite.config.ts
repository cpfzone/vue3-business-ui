import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import dts from 'vite-plugin-dts'
import { fileURLToPath, URL } from 'node:url'

export default defineConfig({
  plugins: [
    vue(),
    dts({ 
      tsconfigPath: './tsconfig.build.json',
      outDir: 'dist/types'
    })
  ],
  build: {
    lib: {
      entry: fileURLToPath(new URL('../packages/components/index.ts', import.meta.url)),
      name: 'DeepCloudBusinessUI',
      fileName: (format) => `deepcloud-business-ui.${format}.js`
    },
    rollupOptions: {
      external: ['vue', 'element-plus', '@element-plus/icons-vue'],
      output: {
        globals: {
          vue: 'Vue',
          'element-plus': 'ElementPlus',
          '@element-plus/icons-vue': 'ElementPlusIconsVue'
        }
      }
    },
    outDir: 'dist',
    sourcemap: true
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('../src', import.meta.url))
    }
  }
}) 