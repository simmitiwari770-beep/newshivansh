import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { FiDownload, FiMail } from 'react-icons/fi'

const roles = ['Full Stack Developer', 'Founder, SGCA Technologies', 'Music Producer']

export function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [displayedText, setDisplayedText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const fullText = roles[currentIndex]
    const typingSpeed = isDeleting ? 45 : 90

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        const next = fullText.slice(0, displayedText.length + 1)
        setDisplayedText(next)
        if (next === fullText) {
          setTimeout(() => setIsDeleting(true), 1200)
        }
      } else {
        const next = fullText.slice(0, displayedText.length - 1)
        setDisplayedText(next)
        if (next === '') {
          setIsDeleting(false)
          setCurrentIndex((prev) => (prev + 1) % roles.length)
        }
      }
    }, typingSpeed)

    return () => clearTimeout(timeout)
  }, [displayedText, isDeleting, currentIndex])

  const scrollToSection = (id) => {
    const el = document.querySelector(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-white pt-28 text-slate-900 dark:bg-navy-900 dark:text-slate-100"
    >
      <div className="container-max relative grid gap-16 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] md:items-center">
        {/* Left: portrait card */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: 'easeOut', delay: 0.1 }}
          className="relative flex justify-center md:justify-start"
        >
          <div className="relative h-[320px] w-[260px] rotate-[-4deg] md:h-[380px] md:w-[300px]">
            <div className="absolute inset-0 rounded-[2.5rem] border-4 border-accent-sky bg-slate-200 shadow-xl dark:bg-gradient-to-b dark:from-accent-sky/40 dark:via-navy-900 dark:to-navy-950" />
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
              className="absolute inset-[10px] overflow-hidden rounded-[2.2rem] border border-white/70 bg-white/90 shadow-xl dark:border-white/10 dark:bg-gradient-to-b dark:from-navy-900/40 dark:via-navy-950/90 dark:to-navy-950"
            >
              <div className="absolute inset-0 bg-noise-texture opacity-25 mix-blend-soft-light dark:opacity-40" />
              <div className="relative flex h-full items-end justify-center pb-6">
                <img
                  src="https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Shivansh working on a laptop"
                  className="h-44 w-44 rounded-3xl object-cover shadow-lg"
                />
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Right: text content */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.1 }}
          className="space-y-10 text-left"
        >
          <div className="space-y-5">
            <div className="badge-soft">
              <span className="h-1.5 w-1.5 rounded-full bg-accent-cyan" />
              <span>Hello, I&apos;m</span>
            </div>
            <h1 className="text-balance text-5xl font-extrabold tracking-tight text-slate-900 md:text-7xl dark:text-slate-50">
              Shivansh
            </h1>
            <p className="text-2xl font-medium text-slate-500 md:text-[1.7rem] dark:text-slate-300">
              <span className="text-accent-sky">{displayedText || '\u00A0'}</span>
            </p>
            <p className="max-w-xl text-lg leading-relaxed text-slate-500 dark:text-slate-400">
              Innovative Full Stack Developer, entrepreneur, and verified music artist. I build
              modern web and mobile applications, lead end-to-end projects, and blend technology,
              design, and music to create impactful digital experiences.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="button-primary group gap-2"
              onClick={() => window.open('/SHIVANSH_2_28_2410030373.pdf', '_blank')}
            >
              <FiDownload className="h-4 w-4" />
              <span>Download Resume</span>
            </motion.button>
            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="button-outline gap-2"
              onClick={() => scrollToSection('#contact')}
            >
              <FiMail className="h-4 w-4" />
              <span>Contact Me</span>
            </motion.button>
          </div>

          <div className="flex flex-wrap items-center gap-10 text-base text-slate-500 dark:text-slate-400">
            <div>
              <p className="text-[0.7rem] uppercase tracking-[0.22em] text-slate-400 dark:text-slate-500">
                Experience
              </p>
              <p className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                3+ <span className="font-normal text-slate-400">Years</span>
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-slate-400 dark:text-slate-500">
                Projects
              </p>
              <p className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                5+ <span className="font-normal text-slate-400">Major</span>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

