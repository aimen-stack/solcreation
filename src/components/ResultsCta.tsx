import { useLayoutEffect, useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import Reveal from './Reveal'
import StatCounter from './StatCounter'
import { useMagnetic } from '../hooks/useMagnetic'

const stats = [
  { value: 150, suffix: '+', label: 'Organizations served' },
  { value: 35, suffix: '%', label: 'Avg. cost reduction' },
  { value: 98, suffix: '%', label: 'Client retention' },
]

// White ribbon tube shape (traced from results-cta/ribbon.svg).
const RIBBON_D =
  'M0.000976562 808.419H0V0H0.000976562V808.419ZM441.327 131.212C471.96 126.17 503.342 133.496 528.577 151.58C554.161 169.976 572.198 199.002 576.396 230.375C578.161 243.58 577.499 264.403 577.495 278.366L577.491 348.972C577.491 359.266 576.966 377.97 578.534 387.344C580.944 401.14 588.772 413.399 600.272 421.391C606.412 425.729 613.421 428.673 620.819 430.024C628.707 431.476 638.239 431.171 646.367 431.171L677.75 431.139C680.119 431.141 685.685 431.219 691.326 431.235V537.54C690.521 537.546 689.826 537.553 689.294 537.553L658.217 537.565C641.283 537.573 624.224 538.251 607.482 535.885C560.766 528.935 519.499 501.719 494.721 461.511C468.371 418.82 471.046 386.625 471.058 339.2L471.081 265.496C471.085 258.267 471.987 248.018 469.537 241.375C467.841 236.771 459.175 234.782 454.937 237.709C447.543 242.818 449.921 256.898 449.921 265.691L449.9 316.129L449.893 517.788V580.789C449.893 603.325 451.516 627.502 445.349 649.116C438.111 674.471 422.532 696.646 401.135 712.053C375.828 730.298 344.275 737.669 313.504 732.521C283.033 727.412 255.814 710.473 237.77 685.395C224.848 667.506 217.29 646.304 215.981 624.273C215.443 615.981 215.698 606.004 215.703 597.547L215.758 553.966C215.784 548.416 216.584 539.586 213.764 535.087C212.181 532.613 209.585 530.965 206.673 530.584C203.629 530.179 200.557 531.085 198.221 533.078C195.907 535.051 194.481 538.031 194.472 541.034C194.44 550.891 194.475 560.867 194.473 570.724L194.463 631.171L194.459 808.419H88.0098L87.9736 619.726L87.9707 565.499C87.9723 550.041 87.2965 532.525 90.3389 517.495C94.3982 497.906 103.403 479.684 116.496 464.562C136.798 440.98 165.685 426.488 196.728 424.318C227.815 422.001 258.533 432.254 281.995 452.781C303.564 471.556 317.528 497.565 321.26 525.916C322.452 535.38 322.255 546.62 322.248 556.256L322.215 592.936C322.209 600.975 321.763 609.316 322.374 617.32C322.632 620.701 323.783 623.247 326.475 625.412C328.697 627.201 331.193 627.943 334.025 627.55C337.846 627.02 340.833 624.694 342.409 621.189C344.294 616.997 343.32 571.409 343.321 563.04L343.329 336.955L343.323 273.524C343.32 259.345 342.691 242.017 344.844 228.271C347.7 210.314 354.729 193.278 365.365 178.53C383.441 153.342 410.751 136.33 441.327 131.212Z'

// Centerline of the connected tube run, traced right-entry -> over the top
// bend -> down -> tapering to its natural rounded end (the other loop at
// bottom-left is a visually separate, disconnected dead-end branch).
const BALL_PATH_D =
  'M691,480 C677.5,477.5 631.83,471.67 610,465 C588.17,458.33 571.83,447.17 560,440 C548.17,432.83 543.83,427.83 539,422 C534.17,416.17 533.5,412 531,405 C528.5,398 525.17,397.5 524,380 C522.83,362.5 524,323.67 524,300 C524,276.33 528,259.67 524,238 C520,216.33 510.67,188 500,170 C489.33,152 473.33,130 460,130 C446.67,130 430.67,152 420,170 C409.33,188 400,209.67 396,238 C392,266.33 396,303 396,340 C396,377 396,425 396,460 C396,495 396,523.5 396,550 C396,576.5 400.33,606.67 396,619 C391.67,631.33 380.67,620.5 370,624 C359.33,627.5 338.33,627.33 332,640 C325.67,652.67 332,684.5 332,700 C332,715.5 332,727.5 332,733'

function RibbonBall({ shouldReduceMotion }: { shouldReduceMotion: boolean | null }) {
  const svgRef = useRef<SVGSVGElement>(null)
  const centerlineRef = useRef<SVGPathElement>(null)
  const circleRef = useRef<SVGCircleElement>(null)

  useLayoutEffect(() => {
    if (shouldReduceMotion) return
    const svg = svgRef.current
    const centerline = centerlineRef.current
    const circle = circleRef.current
    if (!svg || !centerline || !circle) return

    const totalLength = centerline.getTotalLength()
    const progress = { value: 0 }

    let cancelled = false
    let ctx: { revert: () => void } | undefined

    import('../lib/gsap').then(({ gsap }) => {
      if (cancelled) return
      ctx = gsap.context(() => {
        // Ball position scrubs directly with scroll progress through the
        // section, sampled from the actual path geometry (no motion-path
        // plugin needed - getPointAtLength is a native SVG API).
        gsap.to(progress, {
          value: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: svg,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6,
          },
          onUpdate: () => {
            const point = centerline.getPointAtLength(progress.value * totalLength)
            circle.setAttribute('cx', String(point.x))
            circle.setAttribute('cy', String(point.y))
          },
        })
      })
    })

    return () => {
      cancelled = true
      ctx?.revert()
    }
  }, [shouldReduceMotion])

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 691.326 808.419"
      className="block w-full aspect-[691.326/808.419]"
      style={{ overflow: 'visible' }}
    >
      <path d={RIBBON_D} fill="white" />
      {/* Invisible motion guide - not the visible ribbon outline, just the
          centerline the ball's position is sampled from. */}
      <path ref={centerlineRef} d={BALL_PATH_D} fill="none" stroke="none" />
      <defs>
        <radialGradient id="results-cta-ball" cx="35%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#16C1B2" />
          <stop offset="100%" stopColor="#0EA6E3" />
        </radialGradient>
      </defs>
      <circle ref={circleRef} cx="691" cy="480" r="42" fill="url(#results-cta-ball)" />
    </svg>
  )
}

export default function ResultsCta() {
  const shouldReduceMotion = useReducedMotion()
  const ctaMagnetic = useMagnetic<HTMLButtonElement>()

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#16c1b1] to-[#0ea6e4] px-6 py-24 md:px-20 md:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden overflow-hidden lg:block"
      >
        {/* No scroll-linked y offset here - the ribbon must stay flush
            with the section's bottom edge at all times, matching Figma
            exactly (any drift reveals a gap beneath it). */}
        <div style={{ left: '51.99%', bottom: 0, width: '48%' }} className="absolute">
          <RibbonBall shouldReduceMotion={shouldReduceMotion} />
        </div>
        <img
          src="/results-cta/accent.svg"
          alt=""
          className="absolute size-10 xl:size-[53px]"
          style={{ left: '77.36%', bottom: '52.59%' }}
        />
      </div>

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col gap-16 lg:min-h-[560px] lg:justify-between">
        <Reveal>
          <h2 className="max-w-3xl font-['Newsreader',_serif] text-4xl font-bold leading-[normal] text-white sm:text-6xl lg:text-[80px]">
            Turning Healthcare Challenges into Measurable Results
          </h2>
          <p className="mt-8 max-w-xl text-lg leading-[1.34] text-white sm:text-2xl lg:text-[28px]">
            Helping healthcare organizations and employers reduce costs, improve
            outcomes, and move forward with confidence.
          </p>
          <motion.button
            ref={ctaMagnetic.ref}
            onMouseMove={ctaMagnetic.onMouseMove}
            onMouseLeave={ctaMagnetic.onMouseLeave}
            style={{ x: ctaMagnetic.x, y: ctaMagnetic.y }}
            type="button"
            className="mt-10 rounded-full border border-white px-7 py-3.5 text-[15px] font-semibold text-white shadow-[0px_8px_16px_0px_rgba(22,193,174,0.15)] transition-colors hover:bg-white hover:text-[#0b7a86] active:scale-[0.97]"
          >
            Start a Conversation
          </motion.button>

          <div className="mt-14 flex flex-wrap gap-10 sm:gap-16">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col gap-1">
                <p className="font-['Newsreader',_serif] text-4xl font-semibold text-white sm:text-5xl">
                  <StatCounter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="text-sm text-white/80">{stat.label}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <p className="max-w-md font-light text-[15px] text-white/90">
          We don't just advise, we deliver measurable results.
        </p>
      </div>
    </section>
  )
}
