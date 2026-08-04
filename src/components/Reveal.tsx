import type { ReactNode } from 'react'
import { motion } from 'framer-motion'

type RevealProps = {
  children: ReactNode
  delay?: number
  className?: string
  /** Which direction it slides in from. Defaults to sliding up. */
  direction?: 'up' | 'left' | 'right'
  /**
   * Whether the reveal plays only the first time it scrolls into view
   * (default) or resets and replays every time it re-enters the viewport.
   */
  once?: boolean
}

const offsets = {
  up: { y: 24, x: 0 },
  left: { x: -56, y: 0 },
  right: { x: 56, y: 0 },
}

/** Fades + slides its children in as they scroll into view. */
export default function Reveal({
  children,
  delay = 0,
  className,
  direction = 'up',
  once = true,
}: RevealProps) {
  const offset = offsets[direction]

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once, amount: 0.3 }}
      transition={{ duration: 0.6, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}
