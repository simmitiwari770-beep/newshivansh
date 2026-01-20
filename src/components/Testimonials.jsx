import { motion } from 'framer-motion'

const roles = [
  {
    title: 'Full Stack Developer · Physics Wallah',
    period: '2025 — Present',
    description:
      'Developing and maintaining high-traffic learning platforms, improving performance, reliability and student experience.',
  },
  {
    title: 'Founder & Full Stack Developer · SGCA Technologies Pvt. Ltd.',
    period: '2021 — Present',
    description:
      'Managing a studio that delivers HRMS, ERP, booking and management systems, handling everything from architecture to deployment.',
  },
  {
    title: 'Sr. Graphic Designer & Video Editor · Tiwari Digital Studio',
    period: '2022 — Present',
    description:
      'Designing marketing visuals and editing professional video content for clients and campaigns.',
  },
  {
    title: 'Music Producer · Independent',
    period: '2021 — Present',
    description:
      'Verified artist on Spotify and JioSaavn, producing instrumental covers, collaborations and original tracks.',
  },
]

export function Testimonials() {
  return (
    <section
      id="testimonials"
      className="section-padding border-t border-slate-100 bg-white text-slate-900 dark:border-slate-800/60 dark:bg-navy-950 dark:text-slate-100"
    >
      <div className="container-max">
        <div className="mb-10 max-w-2xl">
          <p className="badge-soft mb-4">Experience</p>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl dark:text-slate-50">
            Journey across engineering,
            <br className="hidden sm:block" />
            entrepreneurship and creativity.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-500 dark:text-slate-400">
            A timeline of roles where I&apos;ve combined development, design and content to ship
            products and stories.
          </p>
        </div>

        <div className="relative pl-6 md:pl-8">
          {/* Gradient timeline line */}
          <div className="pointer-events-none absolute left-[3px] top-0 h-full w-px bg-gradient-to-b from-accent-sky/80 via-accent-sky/40 to-transparent dark:from-accent-sky/90 dark:via-accent-cyan/40 dark:to-transparent" />
          {roles.map((role, index) => (
            <motion.article
              key={role.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.45, ease: 'easeOut', delay: index * 0.05 }}
              className="group relative pb-10 last:pb-0"
            >
              <span className="absolute -left-[11px] top-1.5 flex h-5 w-5 items-center justify-center">
                <span className="absolute h-5 w-5 rounded-full bg-accent-sky/10 blur-[2px] group-hover:bg-accent-cyan/20" />
                <span className="relative h-2.5 w-2.5 rounded-full border-2 border-accent-sky bg-slate-50 shadow-md transition-colors duration-300 group-hover:border-accent-cyan dark:bg-navy-950" />
              </span>
              <div className="surface-card p-4 backdrop-blur-sm transition-all duration-300 group-hover:-translate-y-1 group-hover:border-accent-sky/70 group-hover:shadow-lg md:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-[11px] uppercase tracking-[0.22em] text-slate-400 dark:text-slate-500">
                    {role.period}
                  </p>
                  {role.period.includes('Present') && (
                    <span className="inline-flex items-center rounded-full bg-accent-sky/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-accent-sky dark:bg-accent-cyan/10 dark:text-accent-cyan">
                      Current
                    </span>
                  )}
                </div>
                <h3 className="mt-2 text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {role.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                  {role.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
