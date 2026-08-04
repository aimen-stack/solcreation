import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Reveal from './Reveal'
import { useSpotlight } from '../hooks/useSpotlight'
import { useCardTilt } from '../hooks/useCardTilt'

type Testimonial = {
  quote: string
  name: string
  role: string
  photo: string
}

const testimonials: Testimonial[] = [
  {
    quote:
      'They redesigned our self-funded plan around direct-to-provider contracting and cut our total cost of care without shifting more onto employees. Rare combination.',
    name: 'VP Benefits',
    role: 'Employer, ~5,000 lives',
    photo: '/testimonials/author-1.png',
  },
  {
    quote:
      "We needed a partner who understood both the clinical side and the go-to-market side. Sol Creations is the only firm we've worked with that could do both.",
    name: 'CEO',
    role: 'Digital Health Company',
    photo: '/testimonials/author-2.png',
  },
  {
    quote:
      'They brought the same rigor to pharmacy and specialty spend that most firms only bring to network contracts. Our per-member costs finally moved in the right direction.',
    name: 'CFO',
    role: 'Regional Hospital System',
    photo: '/testimonials/author-1.png',
  },
]

function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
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
      className="group relative isolate flex h-full flex-col overflow-hidden rounded-[20px] bg-white p-10 shadow-[0px_24px_24px_0px_rgba(11,23,25,0.02),0px_10px_12px_0px_rgba(11,23,25,0.03)] sm:p-14"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(280px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(22,193,174,0.1), transparent 70%)',
        }}
      />

      <span className="pointer-events-none absolute top-6 left-8 font-['Newsreader',_serif] text-7xl leading-none font-bold text-[#e8fbf8] sm:top-8 sm:left-10">
        "
      </span>

      <p className="relative mt-12 text-xl leading-[1.5] text-[#0b1719]">{testimonial.quote}</p>

      <div className="relative mt-auto flex items-center gap-3 pt-8">
        <img
          src={testimonial.photo}
          alt=""
          className="size-[52px] shrink-0 rounded-full border-2 border-[#16c1ae] object-cover"
        />
        <div className="flex flex-col gap-0.5">
          <p className="text-sm font-bold text-[#0b1719]">{testimonial.name}</p>
          <p className="text-[13px] text-[#5a7a77]">{testimonial.role}</p>
        </div>
      </div>
    </motion.article>
  )
}

export default function Testimonials() {
  const [startIndex, setStartIndex] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)
  // React state updates are batched/async, so a burst of clicks fired
  // within the same tick could all read the same stale `isTransitioning`
  // closure and slip past the guard. This ref updates synchronously, so
  // only the very first click in any burst ever proceeds.
  const isTransitioningRef = useRef(false)

  const handleNext = () => {
    if (isTransitioningRef.current) return
    isTransitioningRef.current = true
    setIsTransitioning(true)
    setStartIndex((i) => (i + 1) % testimonials.length)
    window.setTimeout(() => {
      isTransitioningRef.current = false
      setIsTransitioning(false)
    }, 500)
  }

  // Two-up sliding window: advancing shifts which pair is shown by one,
  // wrapping around, so every testimonial is reachable regardless of how
  // many there are in total.
  const visiblePair = [
    testimonials[startIndex % testimonials.length],
    testimonials[(startIndex + 1) % testimonials.length],
  ]

  return (
    <section className="relative overflow-hidden bg-white px-6 py-24 md:px-20 md:py-32">
      <img
        src="/testimonials/bg-decoration.svg"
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

      <div
        aria-hidden="true"
        className="absolute left-1/2 top-0 flex size-[70px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-[0px_10px_28px_-6px_rgba(22,193,174,0.25)]"
      >
        <img src="/testimonials/sparkles.svg" alt="" className="size-[35px]" />
      </div>

      <div className="relative mx-auto flex max-w-6xl flex-col gap-12 lg:flex-row lg:items-start lg:gap-16">
        <Reveal className="lg:w-[380px] lg:shrink-0">
          <div className="relative">
            <p className="text-[13px] font-bold tracking-[0.26px] text-[#16c1ae] uppercase">
              From the Field
            </p>
            <h2 className="mt-4 font-['Newsreader',_serif] text-4xl leading-[1.15] text-[#0b1719] sm:text-5xl lg:text-[64px]">
              What{' '}
              <span className="bg-gradient-to-b from-[#16c1b1] to-[#0ea6e4] bg-clip-text text-transparent">
                clients
              </span>{' '}
              say when the work is done.
            </h2>

            <div
              aria-hidden="true"
              className="mt-6 ml-10 hidden flex-col items-center md:flex"
            >
              <span className="size-3 rounded-full bg-[#15bfb2]" />
              <span className="h-24 w-px bg-[#15bfb2]/30" />
              <img src="/testimonials/pendant.svg" alt="" className="w-12" />
            </div>
          </div>
        </Reveal>

        <div className="relative flex-1">
          <Reveal>
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={startIndex}
                className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2"
                initial={{ opacity: 0, y: 20, scale: 0.97 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  transition: { duration: 0.5, ease: [0.34, 1.56, 0.64, 1] },
                }}
                exit={{ opacity: 0, y: -20, transition: { duration: 0.4, ease: 'easeOut' } }}
              >
                {visiblePair.map((testimonial) => (
                  <div key={testimonial.name + testimonial.role} className="h-full">
                    <TestimonialCard testimonial={testimonial} />
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </Reveal>

          <motion.button
            type="button"
            aria-label="More testimonials"
            onClick={handleNext}
            disabled={isTransitioning}
            whileTap={{ scale: 0.9 }}
            transition={{ duration: 0.15 }}
            className="absolute top-1/2 right-0 hidden size-[52px] -translate-y-1/2 translate-x-1/2 transition-transform hover:scale-105 disabled:cursor-not-allowed disabled:opacity-60 lg:block"
          >
            <img src="/testimonials/arrow-button.svg" alt="" className="size-full" />
          </motion.button>
        </div>
      </div>
    </section>
  )
}
