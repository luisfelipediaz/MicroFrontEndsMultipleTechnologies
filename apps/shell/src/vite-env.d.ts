/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_WORKOS_CLIENT_ID: string
  readonly VITE_WORKOS_REDIRECT_URI: string
  readonly VITE_WORKOS_DEFAULT_ORG_ID?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
