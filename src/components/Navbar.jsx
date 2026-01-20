import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiMenu, FiX, FiMoon, FiSun } from 'react-icons/fi'

const NAV_ITEMS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#services', label: 'What I Do' },
  { href: '#portfolio', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#testimonials', label: 'Experience' },
  { href: '#blog', label: 'Certifications' },
  { href: '#contact', label: 'Contact' },
]

export function Navbar({ theme, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNavClick = (href) => {
    const el = document.querySelector(href)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      setOpen(false)
    }
  }

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="fixed inset-x-0 top-0 z-40"
    >
      <div
        className={`border-b transition-colors duration-500 ${
          scrolled
            ? 'bg-white/90 border-slate-200/80 backdrop-blur-xl shadow-sm dark:bg-navy-950/90 dark:border-subtle/60'
            : 'bg-transparent border-transparent dark:border-transparent'
        }`}
      >
        <nav className="container-max flex items-center justify-between py-4">
          <button
            type="button"
            className="flex cursor-pointer flex-col items-start leading-tight"
            onClick={() => handleNavClick('#home')}
          >
            <span className="text-lg font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
              Shivansh
            </span>
            <span className="text-xs font-semibold tracking-[0.25em] text-slate-500 uppercase dark:text-slate-400">
              Full Stack Developer
            </span>
          </button>

          <div className="hidden items-center gap-10 md:flex">
            <div className="flex items-center gap-8">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.href}
                  type="button"
                  className="nav-link"
                  onClick={() => handleNavClick(item.href)}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-4">
              <button
                type="button"
                aria-label="Toggle color theme"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:border-slate-700 dark:bg-navy-950 dark:text-slate-200 dark:hover:bg-navy-900"
                onClick={onToggleTheme}
              >
                {theme === 'dark' ? <FiSun className="h-4 w-4" /> : <FiMoon className="h-4 w-4" />}
              </button>
              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className="relative inline-flex items-center justify-center overflow-hidden rounded-full border border-accent-sky bg-accent-sky px-6 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-white"
                onClick={() => handleNavClick('#contact')}
              >
                <span className="pointer-events-none absolute inset-0 bg-gradient-to-r from-accent-sky/0 via-white/30 to-accent-cyan/0 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
                <span className="relative">Hire Me</span>
              </motion.button>
            </div>
          </div>

          <button
            type="button"
            className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white p-2 text-slate-800 dark:border-slate-700/60 dark:bg-navy-950/80 dark:text-slate-200 md:hidden"
            onClick={() => setOpen((prev) => !prev)}
          >
            {open ? <FiX className="h-5 w-5" /> : <FiMenu className="h-5 w-5" />}
          </button>
        </nav>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="border-t border-slate-200 bg-white/95 px-6 pb-6 pt-3 dark:border-subtle dark:bg-navy-950/95 md:hidden"
            >
              <div className="container-max flex flex-col gap-4">
                {NAV_ITEMS.map((item) => (
                  <button
                    key={item.href}
                    type="button"
                    className="nav-link w-max text-base"
                    onClick={() => handleNavClick(item.href)}
                  >
                    {item.label}
                  </button>
                ))}
                <div className="mt-2 flex items-center gap-3">
                  <button
                    type="button"
                    aria-label="Toggle color theme"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 bg-slate-50 text-slate-700 shadow-sm transition hover:bg-slate-100 hover:text-slate-900 dark:border-slate-700 dark:bg-navy-950 dark:text-slate-200 dark:hover:bg-navy-900"
                    onClick={onToggleTheme}
                  >
                    {theme === 'dark' ? (
                      <FiSun className="h-4 w-4" />
                    ) : (
                      <FiMoon className="h-4 w-4" />
                    )}
                  </button>
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="button-primary mt-0 w-max"
                    onClick={() => handleNavClick('#contact')}
                  >
                Contact
                  </motion.button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  )
}

