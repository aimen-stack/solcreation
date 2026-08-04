import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import './Hero.css'

const navLinks = ['Practices', 'Employer Plans', 'Insights', 'About', 'Contact']

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const shouldReduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const photoY = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [0, 0] : [0, 70])
  const ellipseY = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [0, 0] : [0, 32])

  return (
    <section className="hero-section" ref={sectionRef}>
      <div className="hero-stage">
        <div className="hero-photo-frame">
          <motion.div className="hero-ellipse" style={{ y: ellipseY }}>
            <img src="/hero/ellipse.svg" alt="" aria-hidden="true" />
          </motion.div>
          <motion.div
            className="hero-photo"
            style={{ y: photoY }}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.15, ease: 'easeOut' }}
          >
            <img src="/hero/doctor.png" alt="Doctor looking upward" />
          </motion.div>
        </div>

        <header className="hero-nav">
          <div className="hero-logo">
            <img src="/hero/logo.png" alt="Sol Creations" />
          </div>
          <ul className="hero-nav-links">
            {navLinks.map((label) => (
              <li key={label}>
                <a href="#">{label}</a>
              </li>
            ))}
          </ul>
          <button type="button" className="hero-cta">
            Start a Conversation
          </button>
        </header>

        <div className="hero-copy">
          <motion.span
            className="hero-badge"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          >
            Healthcare Consulting
          </motion.span>

          <motion.h1
            className="hero-headline"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            Transforming healthcare through{' '}
            <span className="hero-accent">strategy, innovation &amp; execution.</span>
          </motion.h1>

          <motion.p
            className="hero-subcopy"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.15, ease: 'easeOut' }}
          >
            Sol Creations partners with healthcare organizations and employer health
            plans to drive growth, reduce costs, and deliver measurable results.
          </motion.p>
        </div>
      </div>
    </section>
  )
}
