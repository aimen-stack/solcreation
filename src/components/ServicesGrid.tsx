import { useLayoutEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import Reveal from './Reveal'
import { useSpotlight } from '../hooks/useSpotlight'
import { useCardTilt } from '../hooks/useCardTilt'
import {
  BusinessDevIcon,
  CostReductionIcon,
  DigitalHealthIcon,
  EmployerPlansIcon,
  MarketingIcon,
  ProjectManagementIcon,
} from './icons/ServiceIcons'

type Service = {
  number: string
  title: string
  description: string
  icon: (props: { className?: string }) => React.JSX.Element
  iconGradient: string
  // Card 2's gradient is near-white - the icon needs a dark stroke there
  // instead of the white used against every other (dark/saturated) gradient.
  iconClassName?: string
}

const services: Service[] = [
  {
    number: '01',
    title: 'Digital Health Consulting',
    description:
      'We help organizations evaluate, implement, and optimize digital health solutions that improve patient outcomes and operational performance.',
    icon: DigitalHealthIcon,
    iconGradient: 'from-[#16c1ae] to-[#3ea6f5]',
  },
  {
    number: '02',
    title: 'Cost Reduction & Efficiency',
    description:
      'Our team identifies cost-saving opportunities across facilities, operations, and vendor relationships.',
    icon: CostReductionIcon,
    iconGradient: 'from-[#effffa] via-[#d4fff9] to-[#b7fff7]',
    iconClassName: 'size-7 text-[#0b7a6f]',
  },
  {
    number: '03',
    title: 'Employer Health Plan Consulting',
    description:
      'We partner with employers to design, optimize, and manage high-performing health plans.',
    icon: EmployerPlansIcon,
    iconGradient: 'from-[#3ea6f5] to-[#7eebc9]',
  },
  {
    number: '04',
    title: 'Business Development',
    description:
      'We support growth initiatives through market analysis, partnership development, and strategic outreach.',
    icon: BusinessDevIcon,
    iconGradient: 'from-[#12a392] to-[#16c1ae]',
  },
  {
    number: '05',
    title: 'Marketing & Go-To-Market',
    description: 'We design and execute strategies that position your organization for success.',
    icon: MarketingIcon,
    iconGradient: 'from-[#1e7fcc] to-[#3ea6f5]',
  },
  {
    number: '06',
    title: 'Project & Program Management',
    description:
      'We provide structured oversight to ensure initiatives are delivered on time, on budget, and aligned with strategic objectives.',
    icon: ProjectManagementIcon,
    iconGradient: 'from-[#16c1ae] to-[#7eebc9]',
  },
]

function ServiceCard({ service }: { service: Service }) {
  const spotlight = useSpotlight<HTMLElement>()
  const tilt = useCardTilt<HTMLElement>()

  return (
    <motion.article
      ref={(el) => {
        spotlight.ref.current = el
        tilt.ref.current = el
      }}
      onMouseMove={(e) => {
        spotlight.onMouseMove(e)
        tilt.onMouseMove(e)
      }}
      onMouseLeave={tilt.onMouseLeave}
      style={{ rotateX: tilt.rotateX, rotateY: tilt.rotateY, transformPerspective: 800 }}
      whileHover={{ y: -6, scale: 1.02 }}
      whileTap={{ scale: 0.99 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className="group relative isolate flex h-full flex-col gap-6 overflow-hidden rounded-[20px] border border-[#ebf2f1] bg-white p-8 shadow-[0px_8px_12px_0px_rgba(11,23,25,0.02)] sm:p-10"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(280px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(22,193,174,0.12), transparent 70%)',
        }}
      />

      <div className="relative flex items-center justify-between">
        <motion.div
          whileHover={{ scale: 1.1, rotate: 5 }}
          transition={{ type: 'spring', stiffness: 400, damping: 15 }}
          className={`flex size-14 items-center justify-center rounded-2xl bg-gradient-to-r shadow-[0px_10px_22px_0px_rgba(22,193,174,0.2),0px_6px_14px_0px_rgba(0,0,0,0.08)] ${service.iconGradient}`}
        >
          <service.icon className={service.iconClassName ?? 'size-7 text-white'} />
        </motion.div>
        <span className="text-sm font-semibold text-[#5a7a77]">{service.number}</span>
      </div>

      <div className="relative flex flex-col gap-3">
        <h3 className="font-['Newsreader',_serif] text-2xl font-medium text-[#0b1719]">
          {service.title}
        </h3>
        <p className="text-[15px] leading-relaxed text-[#5a7a77]">{service.description}</p>
      </div>
    </motion.article>
  )
}

// Matches the "Cost Reduction & Efficiency" featured card's palette
// (border-[#0399d5], the #0ea5e8 stop of its gradient, white text).
const HIGHLIGHT_BG = '#0ea5e8'
const HIGHLIGHT_BORDER = '#0399d5'
const HIGHLIGHT_TEXT = '#ffffff'
const HIGHLIGHT_SHADOW =
  '0px 20px 44px 0px rgba(14,165,232,0.35), 0px 10px 26px 0px rgba(3,153,213,0.25)'

type CardRefs = {
  wrap: HTMLElement
  card: HTMLElement
  heading: HTMLElement | null
  description: HTMLElement | null
  number: HTMLElement | null
}

function useServicesGridAnimation(gridRef: React.RefObject<HTMLDivElement | null>) {
  useLayoutEffect(() => {
    const container = gridRef.current
    if (!container) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    // Direct children of the grid are the per-card wrapper divs - this is
    // the entrance target, and separately the highlight loop's scale-pop
    // layer, kept apart from the tilt effect's own transform on the card.
    const wraps = Array.from(container.children) as HTMLElement[]

    // Hide synchronously so there's no flash of visible cards before the
    // GSAP chunk (loaded on demand) has finished fetching.
    for (const wrap of wraps) {
      wrap.style.opacity = '0'
      wrap.style.transform = 'translateY(30px)'
    }

    let cancelled = false
    let ctx: { revert: () => void } | undefined

    import('../lib/gsap').then(({ gsap, ScrollTrigger }) => {
      if (cancelled) return

      ctx = gsap.context(() => {
        const cardRefs: CardRefs[] = wraps
          .map((wrap) => {
            const card = wrap.querySelector<HTMLElement>('article')
            if (!card) return null
            return {
              wrap,
              card,
              heading: card.querySelector<HTMLElement>('h3'),
              description: card.querySelector<HTMLElement>('p'),
              number: card.querySelector<HTMLElement>('span'),
            }
          })
          .filter((c): c is CardRefs => c !== null)

        // Capture each card's real default colors (from its Tailwind
        // classes) before anything animates it, so the highlight loop can
        // revert to the exact right value per card (the featured card's
        // palette differs from the other five).
        const defaults = cardRefs.map(({ card, heading, description, number }) => {
          const cs = getComputedStyle(card)
          return {
            backgroundColor: cs.backgroundColor,
            borderColor: cs.borderColor,
            boxShadow: cs.boxShadow,
            headingColor: heading ? getComputedStyle(heading).color : null,
            descriptionColor: description ? getComputedStyle(description).color : null,
            numberColor: number ? getComputedStyle(number).color : null,
          }
        })

        // PART B: sequential highlight loop, one card at a time, no overlap
        // (a single timeline with tweens appended in order handles that
        // automatically). Starts paused - Part A's entrance kicks it off.
        const highlightTl = gsap.timeline({ repeat: -1, paused: true })
        cardRefs.forEach(({ wrap, card, heading, description, number }, i) => {
          const textEls = [heading, description, number].filter(
            (el): el is HTMLElement => el !== null,
          )
          const textDefaultColors = [
            defaults[i].headingColor,
            defaults[i].descriptionColor,
            defaults[i].numberColor,
          ].filter((c): c is string => c !== null)

          highlightTl.addLabel(`in${i}`)
          highlightTl.to(
            card,
            {
              backgroundColor: HIGHLIGHT_BG,
              borderColor: HIGHLIGHT_BORDER,
              boxShadow: HIGHLIGHT_SHADOW,
              duration: 0.2,
              ease: 'power2.out',
            },
            `in${i}`,
          )
          // Pop layer stays on the wrapper - the card itself keeps its
          // tilt transform untouched, so hover tilt never fights this.
          highlightTl.to(wrap, { scale: 1.05, duration: 0.2, ease: 'back.out(1.7)' }, `in${i}`)
          if (textEls.length) {
            highlightTl.to(
              textEls,
              { color: HIGHLIGHT_TEXT, duration: 0.2, ease: 'power2.out' },
              `in${i}`,
            )
          }

          highlightTl.to({}, { duration: 0.55 }) // hold

          highlightTl.addLabel(`out${i}`)
          highlightTl.to(
            card,
            {
              backgroundColor: defaults[i].backgroundColor,
              borderColor: defaults[i].borderColor,
              boxShadow: defaults[i].boxShadow,
              duration: 0.2,
              ease: 'power2.in',
            },
            `out${i}`,
          )
          highlightTl.to(wrap, { scale: 1, duration: 0.2, ease: 'power2.in' }, `out${i}`)
          if (textEls.length) {
            highlightTl.to(
              textEls,
              {
                color: (idx: number) => textDefaultColors[idx],
                duration: 0.2,
                ease: 'power2.in',
              },
              `out${i}`,
            )
          }
        })

        // Freezes the highlight loop and rewinds it to its unhighlighted
        // starting point, so a replay always begins cleanly from card 0
        // rather than resuming mid-cycle with a stale highlighted card.
        const pauseHighlight = () => highlightTl.pause(0)

        // PART A: staggered entrance, one coordinated tween across all 6
        // cards (not separate/uncoordinated animations). Replays on every
        // scroll-into-view - same "restart on enter, reset on leave"
        // pattern as the rest of the site (see Reveal's `once={false}`) -
        // and resets on exit in EITHER direction, not just scrolling past
        // below.
        gsap.fromTo(
          wraps,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: 'power3.out',
            stagger: 0.15,
            scrollTrigger: {
              trigger: container,
              start: 'top 80%',
              end: 'bottom top',
              toggleActions: 'restart reset restart reset',
              onLeave: pauseHighlight,
              onLeaveBack: pauseHighlight,
            },
            onComplete: () => {
              // The highlight loop only ever starts here, once the entrance
              // stagger has fully finished playing (never mid-entrance),
              // and only if the section is still in view (user could have
              // scrolled past already during the entrance itself). This
              // fires on every replay, not just the first.
              if (ScrollTrigger.isInViewport(container)) {
                highlightTl.play(0)
              }
            },
          },
        )
      }, container)
    })

    return () => {
      cancelled = true
      ctx?.revert()
    }
  }, [gridRef])
}

export default function ServicesGrid() {
  const gridRef = useRef<HTMLDivElement>(null)
  useServicesGridAnimation(gridRef)

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white to-[#e8fbf8] px-6 py-24 md:px-20 md:py-32">
      <img
        src="/services/bg-decoration.svg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute"
        style={{
          left: '-37.4306%',
          top: '-3.5124%',
          width: '159.7162%',
          height: '170.3327%',
          maxWidth: 'none',
        }}
      />

      <div className="relative mx-auto flex max-w-6xl flex-col items-center">
        <Reveal>
          <div className="flex flex-col items-center gap-3 text-center">
            <p className="text-[13px] font-bold tracking-[0.26px] text-[#16c1ae] uppercase">
              What We Do
            </p>
            <h2 className="max-w-xl font-['Newsreader',_serif] text-3xl text-[#0b1719] sm:text-4xl lg:text-[44px]">
              Six practices, one continuous engagement.
            </h2>
          </div>
        </Reveal>

        <div
          ref={gridRef}
          className="mt-16 grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {services.map((service) => (
            <div key={service.number} className="h-full">
              <ServiceCard service={service} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
