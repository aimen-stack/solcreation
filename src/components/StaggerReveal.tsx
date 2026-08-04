import { useLayoutEffect, useRef } from 'react'
import type { ReactNode } from 'react'

type StaggerRevealProps = {
  children: ReactNode
  className?: string
}

/** Animates its direct children in with a GSAP scroll-triggered stagger. */
export default function StaggerReveal({ children, className }: StaggerRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const container = containerRef.current
    if (!container) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const items = Array.from(container.children) as HTMLElement[]
    // Hide synchronously so there's no flash of visible content while the
    // GSAP chunk (loaded on demand, see src/lib/gsap.ts) is still fetching.
    for (const item of items) {
      item.style.opacity = '0'
      item.style.transform = 'translateY(36px) scale(0.97)'
    }

    let cancelled = false
    let ctx: { revert: () => void } | undefined

    import('../lib/gsap').then(({ gsap }) => {
      if (cancelled) return
      ctx = gsap.context(() => {
        gsap.fromTo(
          items,
          { opacity: 0, y: 36, scale: 0.97 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.7,
            ease: 'power3.out',
            stagger: 0.12,
            scrollTrigger: {
              trigger: container,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
          },
        )

        // Subtle continuous depth: alternating cards drift at slightly
        // different rates as the grid scrolls through the viewport. Uses
        // yPercent (a separate transform channel from the entrance tween's
        // y in px) so the two combine instead of fighting for control.
        gsap.to(items, {
          yPercent: (i) => (i % 2 === 0 ? -5 : 5),
          ease: 'none',
          scrollTrigger: {
            trigger: container,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.8,
          },
        })
      }, container)
    })

    return () => {
      cancelled = true
      ctx?.revert()
    }
  }, [])

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  )
}
