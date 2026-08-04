import { motion } from 'framer-motion'
import Reveal from './Reveal'
import { useSpotlight } from '../hooks/useSpotlight'
import { useCardTilt } from '../hooks/useCardTilt'

export default function AboutPractice() {
  const spotlight = useSpotlight<HTMLDivElement>()
  const tilt = useCardTilt<HTMLDivElement>()

  return (
    <section className="mx-auto max-w-6xl px-6 py-24 md:py-32">
      <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-24">
        <Reveal direction="left" once={false}>
          <p className="text-[13px] font-bold tracking-[0.26px] text-[#16c1ae] uppercase">
            About the Practice
          </p>
          <h2 className="mt-4 font-['Newsreader',_serif] text-4xl leading-tight text-[#0b1719] sm:text-5xl lg:text-[54px]">
            Advice is easy. Execution is the work.
          </h2>
          <div className="mt-8 space-y-6 text-lg leading-relaxed text-[#5a7a77] sm:text-xl">
            <p>
              Sol Creations, LLC is a healthcare consulting firm focused on helping
              organizations and employer-sponsored health plans navigate an
              increasingly complex and cost-sensitive environment.
            </p>
            <p>
              We combine strategic insight with hands-on execution to deliver
              measurable results across digital health, operational efficiency, and
              market expansion.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.15} direction="right" once={false}>
          <motion.div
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
            whileHover={{ y: -4, scale: 1.015 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className="group relative isolate flex flex-col gap-6 overflow-hidden rounded-[20px] border border-[rgba(22,193,174,0.2)] bg-[#e8fbf8] p-8 shadow-[0px_10px_28px_0px_rgba(22,193,174,0.15),0px_18px_44px_0px_rgba(11,23,25,0.05)]"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              style={{
                background:
                  'radial-gradient(280px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(255,255,255,0.5), transparent 70%)',
              }}
            />
            <p className="relative font-['Newsreader',_serif] text-2xl font-medium text-[#0b1719] lg:text-[32px]">
              Healthcare organizations and employers need more than advice. They
              need a partner who can execute - and stay through the outcome.
            </p>
            <div className="relative flex items-center gap-3">
              <div className="flex size-9 shrink-0 items-center justify-center rounded-[18px] bg-white">
                <img src="/about/file-signature.svg" alt="" className="size-[18px]" aria-hidden="true" />
              </div>
              <div className="flex flex-col gap-0.5">
                <p className="text-sm font-semibold text-[#0b1719]">Sol Creations, LLC</p>
                <p className="text-xs text-[#5a7a77]">Established Practitioners</p>
              </div>
            </div>
          </motion.div>
        </Reveal>
      </div>
    </section>
  )
}
