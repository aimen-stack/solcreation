import { useRef } from 'react'
import type { MouseEvent } from 'react'
import { useMotionValue, useSpring } from 'framer-motion'

/**
 * Nudges an element toward the cursor while the pointer is within `radius`
 * px of its center, snapping back on leave. Pair with useSpotlight/useCardTilt
 * (separate motion values, so they compose instead of fighting over transform).
 */
export function useMagnetic<T extends HTMLElement>(strength = 0.35, radius = 90) {
  const ref = useRef<T>(null)
  const springConfig = { stiffness: 200, damping: 16, mass: 0.4 }
  const x = useSpring(useMotionValue(0), springConfig)
  const y = useSpring(useMotionValue(0), springConfig)

  function onMouseMove(event: MouseEvent<T>) {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2
    const dx = event.clientX - centerX
    const dy = event.clientY - centerY
    const dist = Math.hypot(dx, dy)

    if (dist > radius) {
      x.set(0)
      y.set(0)
      return
    }
    const pull = (1 - dist / radius) * strength
    x.set(dx * pull)
    y.set(dy * pull)
  }

  function onMouseLeave() {
    x.set(0)
    y.set(0)
  }

  return { ref, x, y, onMouseMove, onMouseLeave }
}
