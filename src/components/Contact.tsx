import { motion } from 'framer-motion'
import StaggerReveal from './StaggerReveal'
import { useSpotlight } from '../hooks/useSpotlight'
import { useMagnetic } from '../hooks/useMagnetic'

export default function Contact() {
  const spotlight = useSpotlight<HTMLFormElement>()
  const submitMagnetic = useMagnetic<HTMLButtonElement>(0.25, 70)

  return (
    <section className="bg-gradient-to-b from-[#e8fbf8] to-white px-6 py-24 md:px-20 md:py-32">
      <div className="mx-auto grid max-w-6xl gap-16 lg:grid-cols-2 lg:items-start lg:gap-20">
        <StaggerReveal>
          <p className="text-[13px] font-bold tracking-[0.22px] text-[#16c1ae] uppercase">
            Get in Touch
          </p>
          <h2 className="mt-4 font-['Newsreader',_serif] text-4xl leading-[1.1] font-medium text-[#0b1719] sm:text-5xl lg:text-[64px]">
            Let's start a<br />
            <span className="text-[#16c1ae] italic">conversation.</span>
          </h2>
          <p className="mt-6 max-w-md text-lg leading-[1.6] text-[#5a7a77]">
            Whether you're exploring a new initiative, optimizing your health plan,
            or need support on an existing project - we're here to help.
          </p>

          <div className="mt-8 flex flex-col gap-4">
            <a
              href="https://linkedin.com"
              className="flex items-center gap-3 font-medium text-[#0b1719] transition-colors hover:text-[#16c1ae]"
            >
              <img src="/contact/linkedin.svg" alt="" className="size-5" />
              Jay Hoffman on LinkedIn →
            </a>
            <a
              href="tel:9015817899"
              className="flex items-center gap-3 font-medium text-[#0b1719] transition-colors hover:text-[#16c1ae]"
            >
              <img src="/contact/phone.svg" alt="" className="size-5" />
              901-581-7899
            </a>
            <a
              href="mailto:jay.hoffman@solcreationsllc.com"
              className="flex items-center gap-3 font-medium text-[#0b1719] transition-colors hover:text-[#16c1ae]"
            >
              <img src="/contact/mail.svg" alt="" className="size-5" />
              jay.hoffman@solcreationsllc.com
            </a>
          </div>
        </StaggerReveal>

        <motion.form
          ref={spotlight.ref}
          onMouseMove={spotlight.onMouseMove}
          onSubmit={(e) => e.preventDefault()}
          whileHover={{ y: -4 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          className="group relative isolate overflow-hidden rounded-[28px] border border-[#ebf2f1] bg-white p-8 shadow-[0px_37px_44px_0px_rgba(0,0,0,0.08)] sm:p-10"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{
              background:
                'radial-gradient(320px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(22,193,174,0.08), transparent 70%)',
            }}
          />
          <StaggerReveal className="relative flex flex-col gap-6">
            <p className="text-xl font-bold text-[#0b1719]">Contact form</p>

            <label className="flex flex-col gap-2">
              <span className="text-xs font-bold tracking-[0.08em] text-[#5a7a77] uppercase">
                Name
              </span>
              <input
                type="text"
                name="name"
                placeholder="Jordan Rivera"
                className="border-b border-[#ebf2f1] pb-2 text-[#0b1719] placeholder:text-[#0b1719]/50 focus:border-[#16c1ae] focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-2">
              <span className="text-xs font-bold tracking-[0.08em] text-[#5a7a77] uppercase">
                Work Email
              </span>
              <input
                type="email"
                name="email"
                placeholder="you@organization.com"
                className="border-b border-[#ebf2f1] pb-2 text-[#0b1719] placeholder:text-[#0b1719]/50 focus:border-[#16c1ae] focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-2">
              <span className="text-xs font-bold tracking-[0.08em] text-[#5a7a77] uppercase">
                How can we help?
              </span>
              <textarea
                name="message"
                rows={2}
                placeholder="A sentence or two about your goals"
                className="resize-none border-b border-[#ebf2f1] pb-2 leading-[1.5] text-[#0b1719] placeholder:text-[#0b1719]/50 focus:border-[#16c1ae] focus:outline-none"
              />
            </label>

            <div className="flex flex-col gap-3">
              <motion.button
                ref={submitMagnetic.ref}
                onMouseMove={submitMagnetic.onMouseMove}
                onMouseLeave={submitMagnetic.onMouseLeave}
                style={{ x: submitMagnetic.x, y: submitMagnetic.y }}
                type="submit"
                className="flex h-[52px] items-center justify-center rounded-full bg-gradient-to-r from-[#16c1ae] to-[#3ea6f5] px-6 text-sm font-bold text-white shadow-[0px_10px_12px_0px_rgba(22,193,174,0.15)] transition-transform hover:scale-[1.02] active:scale-[0.97]"
              >
                Send Message
              </motion.button>
              <p className="text-sm text-[#5a7a77]/90">Demo form - it doesn't send yet.</p>
            </div>
          </StaggerReveal>
        </motion.form>
      </div>
    </section>
  )
}
