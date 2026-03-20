import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { federation } from '@module-federation/vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ command }) => {
  const isDev = command === 'serve'
  const remoteEntry = (port: number) =>
    isDev
      ? `http://localhost:${port}/remoteEntry.js`
      : `http://localhost:${port}/assets/remoteEntry.js`

  return {
    plugins: [
      tailwindcss(),
      react(),
      federation({
        name: 'shell',
        dts: false,
        remotes: {
          mfHome: {
            type: 'module',
            name: 'mfHome',
            entry: remoteEntry(5001),
            entryGlobalName: 'mfHome',
            shareScope: 'default',
          },
          mfTasks: {
            type: 'module',
            name: 'mfTasks',
            entry: remoteEntry(5002),
            entryGlobalName: 'mfTasks',
            shareScope: 'default',
          },
          mfTeam: {
            // Angular uses webpack — but can be exposed as 'module' type
            type: 'module',
            name: 'mfTeam',
            entry: remoteEntry(5003),
            entryGlobalName: 'mfTeam',
            shareScope: 'default',
          },
        },
        shared: {
          react: { singleton: true, requiredVersion: '^18.3.1' },
          'react-dom': { singleton: true, requiredVersion: '^18.3.1' },
          'react-router-dom': { singleton: true, requiredVersion: '^7.1.5' },
        },
      }),
    ],
    server: {
      port: 5000,
      cors: true,
      fs: { strict: false },
    },
    preview: {
      port: 5000,
      cors: true,
    },
    build: {
      target: 'chrome89',
    },
  }
})
