import { useEffect, useRef, useState } from 'react'
import type { MouseEvent } from 'react'
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import type { Variants } from 'framer-motion'
import { useMagnetic } from '../hooks/useMagnetic'
import './Hero.css'

const navLinks = ['Practices', 'Employer Plans', 'Insights', 'About', 'Contact']
const headlineWords = 'Transforming healthcare through'.split(' ')
const rotatingWords = ['strategy', 'innovation', 'execution.']
const ROTATE_MS = 1800

const navContainer: Variants = {
  animate: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
}
const navItem: Variants = {
  initial: { opacity: 0, y: -10 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
}

const wordContainer: Variants = {
  initial: {},
  whileInView: { transition: { staggerChildren: 0.05 } },
}
const word: Variants = {
  initial: { y: '110%' },
  whileInView: { y: '0%', transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] } },
}

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const shouldReduceMotion = useReducedMotion()
  const ctaMagnetic = useMagnetic<HTMLButtonElement>()

  // Cycles the accent line one word at a time instead of showing them all
  // at once - paused (shows plain static text) under reduced motion.
  const [wordIndex, setWordIndex] = useState(0)
  useEffect(() => {
    if (shouldReduceMotion) return
    const id = setTimeout(() => setWordIndex((i) => (i + 1) % rotatingWords.length), ROTATE_MS)
    return () => clearTimeout(id)
  }, [wordIndex, shouldReduceMotion])

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const photoY = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [0, 0] : [0, 70])
  const ellipseY = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [0, 0] : [0, 32])

  // Cursor-driven glow + photo tilt. Motion values are set imperatively in the
  // handler so mousemove never triggers a React re-render.
  const tiltX = useMotionValue(0)
  const tiltY = useMotionValue(0)
  const tiltXSpring = useSpring(tiltX, { stiffness: 120, damping: 16, mass: 0.4 })
  const tiltYSpring = useSpring(tiltY, { stiffness: 120, damping: 16, mass: 0.4 })
  const photoRotateX = useTransform(tiltYSpring, [-0.5, 0.5], [4, -4])
  const photoRotateY = useTransform(tiltXSpring, [-0.5, 0.5], [-4, 4])

  const handleStageMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion) return
    const bounds = event.currentTarget.getBoundingClientRect()
    const relX = (event.clientX - bounds.left) / bounds.width
    const relY = (event.clientY - bounds.top) / bounds.height

    event.currentTarget.style.setProperty('--glow-x', `${relX * 100}%`)
    event.currentTarget.style.setProperty('--glow-y', `${relY * 100}%`)
    event.currentTarget.style.setProperty('--glow-opacity', '1')

    tiltX.set(relX - 0.5)
    tiltY.set(relY - 0.5)
  }

  const handleStageMouseLeave = () => {
    stageRef.current?.style.setProperty('--glow-opacity', '0')
    tiltX.set(0)
    tiltY.set(0)
  }

  return (
    <section className="hero-section" ref={sectionRef}>
      <div
        className="hero-stage"
        ref={stageRef}
        onMouseMove={handleStageMouseMove}
        onMouseLeave={handleStageMouseLeave}
      >
        <div className="hero-photo-frame">
          <motion.div className="hero-ellipse" style={{ y: ellipseY }}>
            <img src="/hero/ellipse.svg" alt="" aria-hidden="true" />
          </motion.div>

          <div className="hero-sonar" aria-hidden="true">
            <span className="hero-sonar-ring" />
            <span className="hero-sonar-ring" />
            <span className="hero-sonar-ring" />
          </div>

          <motion.div
            className="hero-photo"
            style={{
              y: photoY,
              rotateX: shouldReduceMotion ? 0 : photoRotateX,
              rotateY: shouldReduceMotion ? 0 : photoRotateY,
            }}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.15, ease: 'easeOut' }}
          >
            <img src="/hero/doctor.png" alt="Doctor looking upward" />
          </motion.div>
        </div>

        <div className="hero-cursor-glow" aria-hidden="true" />

        <motion.header
          className="hero-nav"
          initial="initial"
          animate="animate"
          variants={navContainer}
        >
          <motion.div className="hero-logo" variants={navItem}>
            <img src="/hero/logo.png" alt="Sol Creations" />
          </motion.div>
          <ul className="hero-nav-links">
            {navLinks.map((label) => (
              <motion.li key={label} variants={navItem}>
                <a href="#">{label}</a>
              </motion.li>
            ))}
          </ul>
          <motion.div variants={navItem}>
            <motion.button
              ref={ctaMagnetic.ref}
              onMouseMove={ctaMagnetic.onMouseMove}
              onMouseLeave={ctaMagnetic.onMouseLeave}
              style={{ x: ctaMagnetic.x, y: ctaMagnetic.y }}
              type="button"
              className="hero-cta"
            >
              Start a Conversation
            </motion.button>
          </motion.div>
        </motion.header>

        <div className="hero-copy">
          <motion.span
            className="hero-badge"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          >
            Healthcare Consulting
          </motion.span>

          <h1 className="hero-headline">
            <motion.span
              initial="initial"
              whileInView="whileInView"
              viewport={{ once: false, amount: 0.3 }}
              variants={wordContainer}
            >
              {headlineWords.map((w, i) => (
                <span className="hero-word-mask" key={`${w}-${i}`}>
                  <motion.span className="hero-word" variants={word}>
                    {w}
                  </motion.span>
                </span>
              ))}
            </motion.span>

            {shouldReduceMotion ? (
              <span className="hero-accent">strategy, innovation &amp; execution.</span>
            ) : (
              <span className="hero-accent hero-rotator" aria-live="polite">
                {rotatingWords.map((w, i) => (
                  <motion.span
                    key={w}
                    className="hero-word"
                    initial={{ y: '100%', opacity: 0 }}
                    animate={
                      wordIndex === i
                        ? { y: '0%', opacity: 1 }
                        : { y: wordIndex > i ? '-100%' : '100%', opacity: 0 }
                    }
                    transition={{ type: 'spring', stiffness: 220, damping: 24 }}
                  >
                    {w}
                  </motion.span>
                ))}
              </span>
            )}
          </h1>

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
