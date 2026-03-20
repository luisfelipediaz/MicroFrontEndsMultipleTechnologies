declare module 'mfHome/App' {
  const App: React.ComponentType
  export default App
}

declare module 'mfTasks/App' {
  export function mount(container: HTMLElement): void
  export function unmount(container: HTMLElement): void
}

declare module 'mfTeam/App' {
  export function mount(container: HTMLElement): void | Promise<void>
  export function unmount(container: HTMLElement): void
}
