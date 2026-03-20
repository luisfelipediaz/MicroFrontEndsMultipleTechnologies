import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { federation } from '@module-federation/vite'

export default defineConfig({
  plugins: [
    vue(),
    federation({
      name: 'mfTasks',
      filename: 'remoteEntry.js',
      dts: false,
      exposes: {
        './App': './src/mount.ts',
      },
      shared: {
        vue: { singleton: true, requiredVersion: '^3.5.0' },
      },
    }),
  ],
  server: {
    port: 5002,
    cors: true,
    fs: { strict: false },
  },
  preview: {
    port: 5002,
    cors: true,
  },
  build: {
    target: 'chrome89',
  },
})
