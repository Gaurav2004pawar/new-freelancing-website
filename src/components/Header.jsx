import { useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion'
import { FiArrowUpRight, FiMenu, FiX } from 'react-icons/fi'
import { Link, NavLink, useLocation } from 'react-router-dom'

const links = [
  { label: 'Home', to: '/' },
  { label: 'About us', to: '/about-us' },
  { label: 'Our services', to: '/services' },
  { label: 'Our portfolio', to: '/clients#portfolio' },
  { label: 'Our clients', to: '/clients' },
  { label: 'Contact us', to: '/contact-us' },
]

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { scrollY } = useScroll()
  const { pathname, hash } = useLocation()
  const reducedMotion = useReducedMotion()
  const isHome = pathname === '/'

  function isNavigationLinkActive(to, isActive) {
    if (to === '/clients#portfolio') return pathname === '/clients' && hash === '#portfolio'
    if (to === '/clients') return pathname === '/clients' && hash !== '#portfolio'
    return isActive
  }

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setScrolled(latest > 16)
  })

  return (
    <header className={`sticky top-0 z-30 transition-all duration-300 ${isHome ? '-mb-[72px] sm:-mb-[84px]' : ''} ${isHome && !scrolled && !menuOpen ? 'border-b border-transparent bg-transparent' : 'border-b border-slate-100 bg-white/90 shadow-sm backdrop-blur-xl'}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-1 sm:px-8 lg:px-10">
        <Link aria-label="DigVijay Media home" className="flex shrink-0 items-center" to="/">
          <motion.img
            alt="DigVijay Media — Digital, Outdoor, Flex"
            animate={reducedMotion ? undefined : { y: [0, -2, 0] }}
            className="h-16 w-16 object-contain sm:h-[76px] sm:w-[76px]"
            src="/digvijay-media-logo.jpeg"
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          />
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-5 lg:flex xl:gap-7">
          {links.map(({ label, to }) => (
            <NavLink
              className={({ isActive }) =>
                `group relative py-3 text-[13px] font-semibold transition-colors after:absolute after:bottom-1 after:left-0 after:h-px after:w-0 after:bg-orange-400 after:transition-all hover:text-orange-500 hover:after:w-full ${isNavigationLinkActive(to, isActive) ? 'text-orange-500 after:w-full' : isHome && !scrolled ? 'text-slate-800' : 'text-slate-700'}`
              }
              end={to === '/'}
              key={to}
              to={to}
            >
              {({ isActive }) => (
                <>
                  {label}
                  {isNavigationLinkActive(to, isActive) && (
                    <motion.span
                      className="absolute -bottom-0.5 left-0 h-0.5 w-full rounded-full bg-gradient-to-r from-orange-400 to-amber-300"
                      layoutId="desktop-nav-underline"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <a
            className={`hidden text-sm font-bold transition-colors hover:text-orange-500 xl:block ${isHome && !scrolled ? 'text-slate-800' : 'text-slate-700'}`}
            href="https://wa.me/918446807929"
            rel="noreferrer"
            target="_blank"
          >
            WhatsApp: +91 84468 07929
          </a>
          <motion.div whileHover={reducedMotion ? undefined : { y: -2 }} whileTap={{ scale: 0.97 }}>
            <Link className="group inline-flex items-center gap-2 rounded-full bg-orange-500 px-5 py-3 text-xs font-bold text-white shadow-lg shadow-orange-950/20 transition hover:bg-orange-400" to="/contact-us">
              Enquire now <FiArrowUpRight aria-hidden="true" className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </motion.div>
        </div>

        <motion.button
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          className="grid h-11 w-11 place-items-center rounded-full border border-slate-200 bg-white/80 text-slate-900 lg:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          type="button"
          whileTap={{ scale: 0.92 }}
        >
          {menuOpen ? <FiX aria-hidden="true" className="text-xl" /> : <FiMenu aria-hidden="true" className="text-xl" />}
        </motion.button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            aria-label="Mobile navigation"
            animate={{ opacity: 1, y: 0 }}
            className="absolute left-0 right-0 top-full border-t border-slate-100 bg-white px-5 pb-5 pt-2 shadow-xl lg:hidden"
            exit={{ opacity: 0, y: -8 }}
            initial={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
          >
            {links.map(({ label, to }, index) => (
              <motion.div
                animate={{ opacity: 1, x: 0 }}
                initial={reducedMotion ? false : { opacity: 0, x: -8 }}
                key={to}
                transition={{ delay: reducedMotion ? 0 : index * 0.035 }}
              >
                <NavLink
                  className={({ isActive }) =>
                    `block border-b border-slate-100 py-3.5 text-sm font-semibold transition-colors ${isNavigationLinkActive(to, isActive) ? 'text-violet-600' : 'text-slate-800'}`
                  }
                  end={to === '/'}
                  onClick={() => setMenuOpen(false)}
                  to={to}
                >
                  {label}
                </NavLink>
              </motion.div>
            ))}
            <Link className="mt-4 inline-flex items-center gap-2 rounded-full bg-violet-700 px-5 py-3 text-sm font-bold text-white" onClick={() => setMenuOpen(false)} to="/contact-us">
              Enquire now <FiArrowUpRight aria-hidden="true" />
            </Link>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}

export default Header
