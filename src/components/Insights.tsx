import { motion } from 'framer-motion'
import Reveal from './Reveal'
import StaggerReveal from './StaggerReveal'
import { useSpotlight } from '../hooks/useSpotlight'
import { useCardTilt } from '../hooks/useCardTilt'

type Post = {
  thumbnail: string
  category: string
  title: string
  excerpt: string
  readTime: string
  date: string
}

const posts: Post[] = [
  {
    thumbnail: '/insights/thumbnail-1.png',
    category: 'Employer Health Plans',
    title:
      'Rethinking Total Cost of Care: A Practical Framework for Self-Funded Employers',
    excerpt:
      'Most cost-containment programs stop at network discounts. We look at where direct-to-provider contracting and pharmacy strategy actually move the needle.',
    readTime: '8 min read',
    date: 'Jan 2026',
  },
  {
    thumbnail: '/insights/thumbnail-2.png',
    category: 'Digital Health',
    title: 'Vendor Selection Without the Regret: A Diligence Checklist',
    excerpt:
      'The five questions we ask before recommending any digital health platform to a client - and the three most operators skip.',
    readTime: '5 min read',
    date: 'Feb 2026',
  },
  {
    thumbnail: '/insights/thumbnail-3.png',
    category: 'Operations',
    title: 'Where Cost Reduction Efforts Quietly Fail',
    excerpt:
      'Sustainable savings live in vendor contracts, staffing models, and facility utilization - not in one-time cuts.',
    readTime: '4 min read',
    date: 'Mar 2026',
  },
]

function PostCard({ post }: { post: Post }) {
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
      className="group relative isolate flex h-full flex-col overflow-hidden rounded-[20px] bg-white shadow-[0px_20px_40px_-8px_rgba(0,0,0,0.08),0px_8px_16px_-4px_rgba(0,0,0,0.06),0px_2px_4px_0px_rgba(0,0,0,0.04)]"
    >
      <div className="h-[275px] w-full shrink-0 overflow-hidden">
        <img
          src={post.thumbnail}
          alt=""
          className="size-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
        />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(280px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(22,193,174,0.1), transparent 70%)',
        }}
      />

      <div className="relative flex flex-1 flex-col gap-3 p-6">
        <span className="inline-flex w-fit items-center rounded-full bg-[#e8fbf8] px-3 py-1 text-[11px] font-bold text-[#16c1ae]">
          {post.category}
        </span>
        <h3 className="font-['Hanken_Grotesk',_sans-serif] text-lg leading-[1.3] font-semibold text-[#0b1719]">
          {post.title}
        </h3>
        <p className="font-['Hanken_Grotesk',_sans-serif] text-sm leading-[1.5] text-[#5a7a77]">
          {post.excerpt}
        </p>
        <div className="mt-auto flex items-center gap-2 pt-4 text-xs">
          <span className="font-semibold text-[#0b1719]">{post.readTime}</span>
          <span className="text-[#5a7a77]">· {post.date}</span>
        </div>
      </div>
    </motion.article>
  )
}

export default function Insights() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24 md:py-32">
      <Reveal>
        <div className="flex flex-col items-center gap-3 text-center">
          <p className="text-[13px] font-bold tracking-[0.26px] text-[#16c1ae] uppercase">
            Recent Writing
          </p>
          <h2 className="font-['Newsreader',_serif] text-3xl text-[#0b1719] sm:text-4xl lg:text-[44px]">
            Insights from the practice.
          </h2>
        </div>
      </Reveal>

      <StaggerReveal className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <div key={post.title} className="h-full">
            <PostCard post={post} />
          </div>
        ))}
      </StaggerReveal>
    </section>
  )
}
