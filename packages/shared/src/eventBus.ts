import type {
  TaskStatusChangedEvent,
  TaskAssignedEvent,
  MemberSelectedEvent,
} from './types'

type EventMap = {
  'task:statusChanged': TaskStatusChangedEvent
  'task:assigned': TaskAssignedEvent
  'member:selected': MemberSelectedEvent
}

type EventName = keyof EventMap

function emit<K extends EventName>(event: K, detail: EventMap[K]): void {
  window.dispatchEvent(new CustomEvent(event, { detail, bubbles: true }))
}

function on<K extends EventName>(
  event: K,
  handler: (detail: EventMap[K]) => void,
): () => void {
  const listener = (e: Event) => {
    handler((e as CustomEvent<EventMap[K]>).detail)
  }
  window.addEventListener(event, listener)
  return () => window.removeEventListener(event, listener)
}

export const eventBus = { emit, on }
