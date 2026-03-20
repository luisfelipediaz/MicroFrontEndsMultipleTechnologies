import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { AuthKitProvider } from '@workos-inc/authkit-react'
import { WorkOsWidgets } from '@workos-inc/widgets'
import App from './App'
import './index.css'
import '@radix-ui/themes/styles.css'
import '@workos-inc/widgets/styles.css'

const root = document.getElementById('root')
if (!root) throw new Error('Root element not found')

createRoot(root).render(
  <StrictMode>
    <AuthKitProvider
      clientId={import.meta.env.VITE_WORKOS_CLIENT_ID}
      redirectUri={import.meta.env.VITE_WORKOS_REDIRECT_URI}
      onRedirectCallback={() => {
        window.location.replace('/home')
      }}
    >
      <WorkOsWidgets>
      <App />
      </WorkOsWidgets>
    </AuthKitProvider>
  </StrictMode>,
)
