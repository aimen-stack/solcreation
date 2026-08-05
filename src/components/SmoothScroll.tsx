import { useEffect } from 'react'

/**
 * Site-wide inertial scrolling via Lenis, wired into the existing GSAP
 * ScrollTrigger ticker so the ribbon-ball/entrance animations elsewhere
 * (ResultsCta, ServicesGrid) stay in sync with the virtual scroll instead of
 * drifting out of step with it. No-op under reduced motion.
 */
export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let cancelled = false
    let lenis: import('lenis').default | undefined
    let rafCallback: ((time: number) => void) | undefined

    Promise.all([import('lenis'), import('../lib/gsap')]).then(([{ default: Lenis }, { gsap, ScrollTrigger }]) => {
      if (cancelled) return

      lenis = new Lenis({
        duration: 1.1,
        easing: (t) => 1 - Math.pow(1 - t, 3),
        smoothWheel: true,
      })

      lenis.on('scroll', ScrollTrigger.update)

      rafCallback = (time: number) => {
        lenis?.raf(time * 1000)
      }
      gsap.ticker.add(rafCallback)
      gsap.ticker.lagSmoothing(0)
    })

    return () => {
      cancelled = true
      if (rafCallback) {
        import('../lib/gsap').then(({ gsap }) => gsap.ticker.remove(rafCallback!))
      }
      lenis?.destroy()
    }
  }, [])

  return null
}
