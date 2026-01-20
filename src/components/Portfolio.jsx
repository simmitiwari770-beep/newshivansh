import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const filters = ['All', 'Web App', 'ERP', 'Tools']

const projects = [
  {
    id: 1,
    title: 'HRMS – Human Resource Management System',
    category: 'ERP',
    tags: ['HR', 'Automation'],
    image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&h=600&fit=crop',
  },
  {
    id: 2,
    title: 'Hotel Booking System',
    category: 'Web App',
    tags: ['Booking', 'Payments'],
    image: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&h=600&fit=crop',
  },
  {
    id: 3,
    title: 'Accounting Management System',
    category: 'Tools',
    tags: ['Finance', 'Dashboard'],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop',
  },
  {
    id: 4,
    title: 'Visitor Management System',
    category: 'Web App',
    tags: ['Security', 'Admin'],
    image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&h=600&fit=crop',
  },
  {
    id: 5,
    title: 'College ERP',
    category: 'ERP',
    tags: ['Education', 'Enterprise'],
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=600&fit=crop',
  },
  {
    id: 6,
    title: 'Boutique Agency Rebrand',
    category: 'Branding',
    tags: ['Identity', 'Strategy'],
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=600&fit=crop',
  },
]

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
  exit: { opacity: 0, y: -10, transition: { duration: 0.3 } },
}

export function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('All')

  const filtered =
    activeFilter === 'All'
      ? projects
      : projects.filter((project) => project.category === activeFilter)

  return (
    <section
      id="portfolio"
      className="section-padding border-t border-slate-100 bg-slate-50 text-slate-900 dark:border-slate-800/60 dark:bg-navy-950 dark:text-slate-100"
    >
      <div className="container-max">
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="badge-soft mb-4">Projects</p>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl dark:text-slate-50">
              Real-world systems for
              <br />
              education, business & media.
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`rounded-full border px-4 py-1.5 text-[0.75rem] font-semibold uppercase tracking-[0.22em] transition ${
                  activeFilter === filter
                    ? 'border-accent-sky bg-accent-sky text-white shadow-sm'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-accent-sky/60 hover:text-accent-sky dark:border-slate-600/60 dark:bg-navy-900/60 dark:text-slate-300'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid gap-6 md:grid-cols-3"
        >
          <AnimatePresence mode="wait">
            {filtered.map((project, index) => (
              <motion.article
                key={project.id}
                variants={cardVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                transition={{ delay: index * 0.05 }}
                className={`group relative overflow-hidden surface-card shadow-sm transition-all duration-300 hover:shadow-xl dark:bg-gradient-to-b dark:from-navy-900/90 dark:to-navy-950/95 ${
                  index % 3 === 0 ? 'md:col-span-2' : ''
                }`}
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-90 dark:from-navy-950/95 dark:via-navy-950/70" />
                </div>

                <div className="absolute inset-0 flex flex-col justify-end p-6 lg:p-8">
                  <p className="text-xs font-medium uppercase tracking-[0.22em] text-accent-sky/90">
                    {project.category}
                  </p>
                  <h3 className="mt-2 text-xl font-bold text-white transition-transform duration-300 group-hover:translate-x-1 lg:text-2xl">
                    {project.title}
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-white/10 backdrop-blur-sm px-3 py-1 text-xs font-medium uppercase tracking-[0.1em] text-white/90 ring-1 ring-white/20 transition-all duration-300 group-hover:bg-white/20"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-accent-sky/20 via-accent-sky/0 to-transparent opacity-0 group-hover:opacity-100"
                />
                
                <div className="absolute top-4 right-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <div className="rounded-full bg-white/10 backdrop-blur-md p-2 ring-1 ring-white/20">
                    <svg
                      className="h-5 w-5 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                      />
                    </svg>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}

