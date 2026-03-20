import { useEffect, useRef } from 'react'

interface Props {
  mount: (container: HTMLElement) => void | Promise<void>
  unmount: (container: HTMLElement) => void
}

/**
 * Generic wrapper that bridges React routing lifecycle with non-React MFs.
 * Calls mount() when the component mounts, unmount() when it unmounts.
 */
export function MicroFrontendWrapper({ mount, unmount }: Props) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    mount(container)

    return () => {
      unmount(container)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return <div ref={containerRef} style={{ width: '100%', minHeight: '100%' }} />
}
