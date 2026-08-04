import { useLayoutEffect, useRef, useState } from 'react'

/** Floating ball that travels down a fixed track as the whole page scrolls. */
export default function ScrollProgressBall() {
  const ballRef = useRef<HTMLDivElement>(null)
  const [enabled] = useState(
    () => typeof window !== 'undefined' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  useLayoutEffect(() => {
    if (!enabled) return
    const ball = ballRef.current
    if (!ball) return

    let cancelled = false
    let trigger: { kill: () => void } | undefined

    import('../lib/gsap').then(({ ScrollTrigger }) => {
      if (cancelled) return
      trigger = ScrollTrigger.create({
        start: 0,
        end: () => document.documentElement.scrollHeight - window.innerHeight,
        scrub: true,
        onUpdate: (self) => {
          ball.style.top = `${self.progress * 100}%`
        },
      })
    })

    return () => {
      cancelled = true
      trigger?.kill()
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-[18vh] right-6 z-40 hidden h-[64vh] w-px lg:block"
    >
      <div className="absolute inset-0 bg-white opacity-40 mix-blend-difference" />
      <div
        ref={ballRef}
        className="absolute left-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-b from-[#16c1ae] to-[#0ea6e4] shadow-[0_2px_10px_rgba(22,193,174,0.5)]"
        style={{ top: '0%' }}
      />
    </div>
  )
}
