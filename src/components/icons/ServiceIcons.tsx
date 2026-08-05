import { motion } from 'framer-motion'
import type { Transition } from 'framer-motion'

type Shape =
  | { type: 'polyline'; points: string }
  | { type: 'path'; d: string }
  | { type: 'rect'; x: number; y: number; width: number; height: number; rx?: number }

const draw = (delay: number): { hidden: object; visible: object; transition: Transition } => ({
  hidden: { pathLength: 0, opacity: 0 },
  visible: { pathLength: 1, opacity: 1 },
  transition: { duration: 0.7, delay, ease: 'easeOut' },
})

function Shapes({ shapes }: { shapes: Shape[] }) {
  return (
    <>
      {shapes.map((shape, i) => {
        const anim = draw(i * 0.15)
        const common = {
          initial: 'hidden',
          whileInView: 'visible',
          viewport: { once: false, amount: 0.6 },
          variants: { hidden: anim.hidden, visible: anim.visible },
          transition: anim.transition,
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth: 1.75,
          strokeLinecap: 'round' as const,
          strokeLinejoin: 'round' as const,
        }
        if (shape.type === 'polyline')
          return <motion.polyline key={i} points={shape.points} {...common} />
        if (shape.type === 'rect')
          return (
            <motion.rect
              key={i}
              x={shape.x}
              y={shape.y}
              width={shape.width}
              height={shape.height}
              rx={shape.rx}
              {...common}
            />
          )
        return <motion.path key={i} d={shape.d} {...common} />
      })}
    </>
  )
}

type IconProps = { className?: string }

function Icon({ shapes, className }: { shapes: Shape[] } & IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className ?? 'size-7 text-white'} aria-hidden="true">
      <Shapes shapes={shapes} />
    </svg>
  )
}

// Heartbeat/EKG line.
export function DigitalHealthIcon(props: IconProps) {
  return (
    <Icon
      shapes={[{ type: 'polyline', points: '2,12 7,12 9,6 13,18 15,12 22,12' }]}
      {...props}
    />
  )
}

// Downward trend line + arrowhead.
export function CostReductionIcon(props: IconProps) {
  return (
    <Icon
      shapes={[
        { type: 'polyline', points: '3,7 9,13 13,9 20,16' },
        { type: 'polyline', points: '20,10 20,16 14,16' },
      ]}
      {...props}
    />
  )
}

// Shield with checkmark.
export function EmployerPlansIcon(props: IconProps) {
  return (
    <Icon
      shapes={[
        { type: 'path', d: 'M12,3 L19,6 L19,11 C19,16 16,19.5 12,21 C8,19.5 5,16 5,11 L5,6 Z' },
        { type: 'polyline', points: '8.5,12 11,14.5 15.5,9.5' },
      ]}
      {...props}
    />
  )
}

// Upward trend line + arrowhead.
export function BusinessDevIcon(props: IconProps) {
  return (
    <Icon
      shapes={[
        { type: 'polyline', points: '3,18 9,12 13,16 20,8' },
        { type: 'polyline', points: '14,8 20,8 20,14' },
      ]}
      {...props}
    />
  )
}

// Megaphone with a sound-wave arc.
export function MarketingIcon(props: IconProps) {
  return (
    <Icon
      shapes={[
        { type: 'path', d: 'M3,10 L3,14 L7,14 L14,18 L14,6 L7,10 Z' },
        { type: 'path', d: 'M17,9 C18.5,10.2 18.5,13.8 17,15' },
      ]}
      {...props}
    />
  )
}

// Clipboard with a checkmark.
export function ProjectManagementIcon(props: IconProps) {
  return (
    <Icon
      shapes={[
        { type: 'rect', x: 5, y: 4, width: 14, height: 16, rx: 2 },
        { type: 'rect', x: 9, y: 2, width: 6, height: 3, rx: 1 },
        { type: 'polyline', points: '8.5,13 10.5,15 15.5,10' },
      ]}
      {...props}
    />
  )
}
