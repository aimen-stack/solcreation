import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Footer from './Footer'
import ScrollProgressBall from './ScrollProgressBall'
import RibbonCursor from './RibbonCursor'
import SmoothScroll from './SmoothScroll'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
]

export default function Layout() {
  const location = useLocation()
  // Home renders its own full-width hero nav — skip the generic header there.
  const isHome = location.pathname === '/'

  return (
    <div className="flex min-h-screen flex-col">
      <SmoothScroll />
      <RibbonCursor />
      <ScrollProgressBall />
      {!isHome && (
        <header className="sticky top-0 z-50 border-b border-black/5 bg-paper/80 backdrop-blur">
          <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
            <NavLink to="/" className="text-lg font-semibold tracking-tight">
              Sole<span className="text-accent">Creation</span>
            </NavLink>
            <ul className="flex gap-6 text-sm">
              {links.map((link) => (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    end={link.to === '/'}
                    className={({ isActive }) =>
                      `transition-colors hover:text-accent ${
                        isActive ? 'text-accent' : 'text-ink/60'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </header>
      )}

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  )
}
