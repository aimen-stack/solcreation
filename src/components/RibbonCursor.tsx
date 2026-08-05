import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

const BALL_SIZE = 20

/** The cursor follows as an actual ball - same radial gradient as the
 * ResultsCta ribbon ball (#16C1B2 -> #0EA6E3) - with a spring lag instead of
 * a trail/particle effect. Native cursor stays visible; this just follows
 * alongside it. Desktop + motion-ok only. */
export default function RibbonCursor() {
  const [enabled] = useState(() => {
    if (typeof window === 'undefined') return false
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
    return window.matchMedia('(hover: hover) and (pointer: fine)').matches
  })

  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const springX = useSpring(x, { stiffness: 200, damping: 20, mass: 0.6 })
  const springY = useSpring(y, { stiffness: 200, damping: 20, mass: 0.6 })
  const scale = useSpring(1, { stiffness: 300, damping: 15 })

  useEffect(() => {
    if (!enabled) return

    const handleMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      x.set(event.clientX - BALL_SIZE / 2)
      y.set(event.clientY - BALL_SIZE / 2)
    }
    const handleDown = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      scale.set(1.6)
      window.setTimeout(() => scale.set(1), 150)
    }

    window.addEventListener('pointermove', handleMove)
    window.addEventListener('pointerdown', handleDown)
    return () => {
      window.removeEventListener('pointermove', handleMove)
      window.removeEventListener('pointerdown', handleDown)
    }
  }, [enabled, x, y, scale])

  if (!enabled) return null

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[100] rounded-full"
      style={{
        width: BALL_SIZE,
        height: BALL_SIZE,
        x: springX,
        y: springY,
        scale,
        background: 'radial-gradient(circle at 35% 35%, #16C1B2, #0EA6E3)',
        boxShadow: '0 4px 14px rgba(14,166,227,0.45)',
      }}
    />
  )
}
