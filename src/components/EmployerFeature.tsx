import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import Reveal from './Reveal'
import { useSpotlight } from '../hooks/useSpotlight'
import { useCardTilt } from '../hooks/useCardTilt'

const focusAreas = [
  'Health plan design and optimization',
  'Network strategy - high-performance and narrow networks',
  'Direct-to-provider contracting strategies',
  'Digital health and point-solution integration',
  'Pharmacy and specialty cost management',
  'Data analysis and performance benchmarking',
]

export default function EmployerFeature() {
  const sectionRef = useRef<HTMLElement>(null)
  const shouldReduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })
  const photoY = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [0, 0] : [-24, 24])

  const darkCardSpotlight = useSpotlight<HTMLDivElement>()
  const darkCardTilt = useCardTilt<HTMLDivElement>()
  const focusCardSpotlight = useSpotlight<HTMLDivElement>()
  const focusCardTilt = useCardTilt<HTMLDivElement>()

  return (
    <section
      ref={sectionRef}
      className="bg-gradient-to-br from-[#e9fcf9] to-[#f1f7f6] px-6 py-24 md:px-20 md:py-32"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-16 lg:flex-row lg:items-start">
        <motion.div
          ref={(el) => {
            darkCardSpotlight.ref.current = el
            darkCardTilt.ref.current = el
          }}
          onMouseMove={(e) => {
            darkCardSpotlight.onMouseMove(e)
            darkCardTilt.onMouseMove(e)
          }}
          onMouseLeave={darkCardTilt.onMouseLeave}
          style={{
            rotateX: darkCardTilt.rotateX,
            rotateY: darkCardTilt.rotateY,
            transformPerspective: 1200,
          }}
          whileHover={{ y: -4 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          className="group relative isolate flex flex-col items-start gap-6 overflow-hidden rounded-3xl bg-[#0b1719] p-8 shadow-[0px_6px_18px_-6px_rgba(0,0,0,0.08),0px_18px_48px_-12px_rgba(0,0,0,0.15)] sm:p-12 lg:flex-1"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{
              background:
                'radial-gradient(360px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(22,193,174,0.15), transparent 70%)',
            }}
          />

          <Reveal once={false} className="relative">
            <span className="rounded-full bg-gradient-to-b from-[#16c0b0] to-[#0ea6e5] px-4 py-1.5 text-xs font-bold text-[#0b1719] uppercase">
              Featured Practice
            </span>
          </Reveal>

          <Reveal once={false} delay={0.15} className="relative">
            <h2 className="font-['Newsreader',_serif] text-4xl leading-[1.1] font-semibold text-white sm:text-5xl lg:text-[56px]">
              Cost containment, without shifting the burden.
            </h2>
          </Reveal>

          <Reveal once={false} delay={0.3} className="relative flex flex-col gap-6">
            <p className="font-['Hanken_Grotesk',_sans-serif] text-sm text-[#7eebc9]">
              Employer Plans · Cost Containment · 8 min read
            </p>

            <p className="font-['Hanken_Grotesk',_sans-serif] text-lg leading-[1.6] text-white/80">
              Most cost-containment programs stop at network discounts. That leaves
              the largest levers untouched - direct-to-provider contracting,
              high-performance networks, pharmacy strategy, and the integration of
              digital point solutions.
            </p>

            <p className="font-['Hanken_Grotesk',_sans-serif] text-base leading-[1.6] text-white/70">
              We partner with employers to design, optimize, and manage
              high-performing health plans, with a relentless focus on reducing
              total cost of care while improving employee access and outcomes.
            </p>

            <div className="flex w-full gap-4 rounded-[20px] border border-[rgba(22,193,174,0.2)] bg-[#0b1719] p-4">
              <div className="w-1.5 shrink-0 self-stretch rounded-[3px] bg-[#16c1ae]" />
              <p className="font-['Newsreader',_serif] text-xl leading-[1.4] text-[#7eebc9] italic">
                "Advice is cheap. What our clients pay for is the discipline to see
                the plan through - and the numbers to prove it worked."
              </p>
            </div>
          </Reveal>
        </motion.div>

        <Reveal once={false} delay={0.15} className="flex flex-col gap-6 lg:w-[520px] lg:shrink-0">
          <div className="group relative h-64 w-full overflow-hidden rounded-2xl shadow-[0px_10px_24px_-10px_rgba(0,0,0,0.1)] sm:h-80 lg:h-[408px]">
            <motion.img
              src="/employer-feature/photo.png"
              alt="Consulting team reviewing a health plan strategy"
              style={{ y: photoY }}
              className="absolute inset-0 -top-[8%] h-[116%] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
            />
          </div>

          <motion.div
            ref={(el) => {
              focusCardSpotlight.ref.current = el
              focusCardTilt.ref.current = el
            }}
            onMouseMove={(e) => {
              focusCardSpotlight.onMouseMove(e)
              focusCardTilt.onMouseMove(e)
            }}
            onMouseLeave={focusCardTilt.onMouseLeave}
            style={{
              rotateX: focusCardTilt.rotateX,
              rotateY: focusCardTilt.rotateY,
              transformPerspective: 1000,
            }}
            whileHover={{ y: -4 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className="group relative isolate flex flex-col gap-5 overflow-hidden rounded-2xl border border-[#ebf2f1] bg-white px-8 pt-7 pb-8 shadow-[0px_10px_28px_-12px_rgba(0,0,0,0.05)]"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              style={{
                background:
                  'radial-gradient(280px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(22,193,174,0.1), transparent 70%)',
              }}
            />
            <p className="relative font-['Hanken_Grotesk',_sans-serif] text-xl font-semibold text-[#0b1719]">
              Key Focus Areas
            </p>
            <ul className="relative flex flex-col gap-4">
              {focusAreas.map((area) => (
                <li key={area} className="flex items-start gap-3">
                  <img
                    src="/employer-feature/teal-check.svg"
                    alt=""
                    aria-hidden="true"
                    className="size-5 shrink-0"
                  />
                  <span className="font-['Hanken_Grotesk',_sans-serif] text-base leading-[1.4] text-[#0b1719]">
                    {area}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>
        </Reveal>
      </div>
    </section>
  )
}
