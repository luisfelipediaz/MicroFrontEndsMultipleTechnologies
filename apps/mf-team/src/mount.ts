/**
 * Module Federation entry point for mf-team (Angular 17 standalone).
 * Exposes mount/unmount so the React shell can control the lifecycle.
 */
import 'zone.js'
import { ApplicationRef } from '@angular/core'
import { bootstrapApplication } from '@angular/platform-browser'
import { provideAnimations } from '@angular/platform-browser/animations'
import { AppComponent } from './app/app.component'

interface MFHandle {
  appRef: ApplicationRef
  mountEl: HTMLElement
}

const handles = new WeakMap<HTMLElement, MFHandle>()

export async function mount(container: HTMLElement): Promise<void> {
  // Create a child element Angular will bootstrap into
  const mountEl = document.createElement('div')
  mountEl.style.cssText = 'width:100%;min-height:100%'
  container.appendChild(mountEl)

  // Angular standalone bootstrap — targets the <app-root> tag inside mountEl
  const root = document.createElement('app-root')
  mountEl.appendChild(root)

  const appRef = await bootstrapApplication(AppComponent, {
    providers: [provideAnimations()],
  })

  handles.set(container, { appRef, mountEl })
}

export function unmount(container: HTMLElement): void {
  const handle = handles.get(container)
  if (handle) {
    handle.appRef.destroy()
    handles.delete(container)
  }
  container.innerHTML = ''
}
