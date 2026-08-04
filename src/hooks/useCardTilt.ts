import { useRef } from 'react'
import type { MouseEvent } from 'react'
import { useMotionValue, useSpring, useTransform } from 'framer-motion'

/**
 * 3D tilt driven by cursor position, expressed as Framer Motion values so it
 * composes with whileHover on the same element instead of fighting over the
 * transform property. Pair with useSpotlight for the glow (CSS vars only,
 * no transform, so the two never collide either).
 */
export function useCardTilt<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const px = useMotionValue(0.5)
  const py = useMotionValue(0.5)
  const springConfig = { stiffness: 300, damping: 30, mass: 0.5 }
  const rotateX = useSpring(useTransform(py, [0, 1], [7, -7]), springConfig)
  const rotateY = useSpring(useTransform(px, [0, 1], [-7, 7]), springConfig)

  function onMouseMove(event: MouseEvent<T>) {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    px.set((event.clientX - rect.left) / rect.width)
    py.set((event.clientY - rect.top) / rect.height)
  }

  function onMouseLeave() {
    px.set(0.5)
    py.set(0.5)
  }

  return { ref, rotateX, rotateY, onMouseMove, onMouseLeave }
}
