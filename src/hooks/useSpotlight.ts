import { useRef } from 'react'
import type { MouseEvent } from 'react'

/**
 * Tracks the cursor position within an element as CSS custom properties
 * (--spot-x/--spot-y) via direct DOM writes, skipping React re-renders so
 * the hover glow stays cheap even on frequent mousemove events.
 */
export function useSpotlight<T extends HTMLElement>() {
  const ref = useRef<T>(null)

  function onMouseMove(event: MouseEvent<T>) {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    el.style.setProperty('--spot-x', `${event.clientX - rect.left}px`)
    el.style.setProperty('--spot-y', `${event.clientY - rect.top}px`)
  }

  return { ref, onMouseMove }
}
