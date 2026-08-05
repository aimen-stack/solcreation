import { CoverflowCarousel } from './ui/coverflow-carousel'
import Reveal from './Reveal'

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
    title: 'Rethinking Total Cost of Care: A Practical Framework for Self-Funded Employers',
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
  {
    thumbnail: '/insights/thumbnail-4.jpg',
    category: 'Marketing',
    title: 'Why Most Healthcare Marketing Budgets Underperform',
    excerpt:
      'Spend follows channels, not outcomes. A simple attribution fix that changes where the next dollar should go.',
    readTime: '6 min read',
    date: 'Apr 2026',
  },
  {
    thumbnail: '/insights/thumbnail-5.jpg',
    category: 'Business Development',
    title: 'The Referral Pipeline Most Practices Never Build',
    excerpt:
      'Growth usually gets chased through new patient acquisition. The bigger lever is almost always the one already in the building.',
    readTime: '7 min read',
    date: 'May 2026',
  },
  {
    thumbnail: '/insights/thumbnail-6.jpg',
    category: 'Project Management',
    title: 'The 90-Day Playbook for New Health Plan Launches',
    excerpt:
      'The launches that hold together under pressure share one habit: they sequence dependencies before they sequence tasks.',
    readTime: '6 min read',
    date: 'Jun 2026',
  },
  {
    thumbnail: '/insights/thumbnail-7.jpg',
    category: 'Employer Health Plans',
    title: "Self-Funding Isn't Right for Everyone - Here's the Math",
    excerpt:
      'The claims volume and risk tolerance thresholds we actually check before recommending a move off fully insured.',
    readTime: '5 min read',
    date: 'Jul 2026',
  },
  {
    thumbnail: '/insights/thumbnail-8.jpg',
    category: 'Digital Health',
    title: 'The ROI Question Every Digital Health Pilot Should Answer First',
    excerpt:
      "Most pilots measure engagement. The ones that survive procurement measure something the CFO's office already tracks.",
    readTime: '5 min read',
    date: 'Aug 2026',
  },
]

// Line-clamping title/excerpt keeps every card the same height regardless of
// how long each post's copy runs - the carousel's tilt math only depends on
// card width, but uneven card heights would still look wrong sitting side by side.
const slides = posts.map((post) => ({
  src: post.thumbnail,
  alt: post.title,
  content: (
    <div className="flex flex-1 flex-col gap-2 p-4">
      <span className="inline-flex w-fit items-center rounded-full bg-[#e8fbf8] px-2.5 py-1 text-[10px] font-bold text-[#16c1ae]">
        {post.category}
      </span>
      <h3 className="line-clamp-2 font-['Hanken_Grotesk',_sans-serif] text-[15px] leading-[1.3] font-semibold text-[#0b1719]">
        {post.title}
      </h3>
      <p className="line-clamp-2 font-['Hanken_Grotesk',_sans-serif] text-[13px] leading-[1.5] text-[#5a7a77]">
        {post.excerpt}
      </p>
      <div className="mt-auto flex items-center gap-1.5 pt-1 text-[11px]">
        <span className="font-semibold text-[#0b1719]">{post.readTime}</span>
        <span className="text-[#5a7a77]">· {post.date}</span>
      </div>
    </div>
  ),
}))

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

      <div className="mt-16">
        <CoverflowCarousel
          slides={slides}
          showPagination
          showNavigation
          cardWidth="clamp(220px, 26vw, 320px)"
          cardHeight="calc(var(--cf-card) * 1.75)"
          cardClassName="aspect-auto bg-white"
          label="Recent writing carousel"
        />
      </div>
    </section>
  )
}
