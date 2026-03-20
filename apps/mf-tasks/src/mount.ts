/**
 * Module Federation entry point for mf-tasks (Vue 3).
 * Exposes mount/unmount so the shell can control the lifecycle.
 */
import { createApp, type App } from 'vue'
import AppVue from './App.vue'

const VUE_APP_KEY = '__mfTasksVueApp__'

export function mount(container: HTMLElement): void {
  // Create a child element Vue will own
  const el = document.createElement('div')
  el.style.cssText = 'width:100%;min-height:100%'
  container.appendChild(el)

  const app: App = createApp(AppVue)
  app.mount(el)

  // Store reference for cleanup
  ;(container as unknown as Record<string, unknown>)[VUE_APP_KEY] = app
}

export function unmount(container: HTMLElement): void {
  const app = (container as unknown as Record<string, unknown>)[VUE_APP_KEY] as App | undefined
  if (app) {
    app.unmount()
    delete (container as unknown as Record<string, unknown>)[VUE_APP_KEY]
  }
  container.innerHTML = ''
}
