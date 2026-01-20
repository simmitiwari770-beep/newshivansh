import { motion } from 'framer-motion'
import { FiMail, FiMapPin, FiPhone, FiUser } from 'react-icons/fi'

export function About() {
  return (
    <section
      id="about"
      className="section-padding border-t border-slate-100 bg-slate-50 text-slate-900 dark:border-slate-800/60 dark:bg-navy-900 dark:text-slate-100"
    >
      <div className="container-max grid gap-12 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1.2fr)] md:items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="relative h-[320px] rounded-[2.5rem] md:h-[380px]"
        >
          <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-br from-accent-sky/5 via-slate-100 to-slate-200 shadow-xl dark:from-accent-sky/40 dark:via-navy-900 dark:to-navy-950" />
          <div className="absolute inset-[12px] overflow-hidden rounded-[2.2rem] border border-slate-200 bg-white dark:border-white/10 dark:bg-gradient-to-b dark:from-navy-900/80 dark:via-navy-950/95 dark:to-navy-950">
            <div className="absolute inset-0 bg-noise-texture opacity-20 mix-blend-soft-light dark:opacity-40" />
            <div className="relative flex h-full flex-col justify-between p-6">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.25em] text-slate-400">
                    Independent Designer
                  </p>
                  <p className="mt-1 text-base font-semibold text-slate-900 dark:text-slate-100">
                    Based in Copenhagen, working worldwide with remote-first teams.
                  </p>
                </div>
                  <div className="h-12 w-12 rounded-2xl bg-gradient-to-tr from-accent-sky to-accent-cyan shadow-glow-cyan" />
              </div>
              <div className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-600 shadow-sm dark:bg-navy-900/60 dark:text-slate-300">
                <p className="font-semibold text-accent-sky">Design that compounds over time.</p>
                <p className="mt-2 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  I partner with founders and product teams to launch zero-to-one products, refine
                  onboarding, and mature visual systems across platforms.
                </p>
              </div>
            </div>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="absolute -right-4 -bottom-8 w-[70%] rounded-2xl border border-slate-200 bg-white p-4 text-xs text-slate-600 shadow-lg md:-right-10 md:w-[68%] dark:border-subtle dark:bg-navy-950/90 dark:text-slate-300"
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-slate-400 dark:text-slate-500">
              Selected Clients
            </p>
            <p className="mt-2 text-[11px] leading-relaxed">
              Notion-style platforms, B2B SaaS dashboards, boutique agencies, and emerging fintech.
            </p>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: 'easeOut', delay: 0.1 }}
          className="space-y-6"
        >
          <div>
            <p className="badge-soft mb-4">About</p>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl dark:text-slate-50">
              Full stack developer,
              <br />
              entrepreneur & music artist.
            </h2>
          </div>
          <p className="text-base leading-relaxed text-slate-500 dark:text-slate-400">
            I&apos;m Shivansh, a Full Stack Developer, founder of SGCA Technologies Pvt. Ltd. and a
            verified music artist. I build web applications, design user experiences, and produce
            digital content that connects technology with creativity.
          </p>
          <p className="text-base leading-relaxed text-slate-500 dark:text-slate-400">
            From HRMS and ERP systems to music videos and brand visuals, I enjoy working end-to-end:
            architecture, databases, APIs, UI, and final polish.
          </p>

          <dl className="grid gap-4 text-base text-slate-600 dark:text-slate-300 sm:grid-cols-2">
            <div className="flex items-center gap-3">
              <FiUser className="h-4 w-4 text-accent-sky" />
              <div>
                <dt className="text-[0.7rem] uppercase tracking-[0.22em] text-slate-400 dark:text-slate-500">
                  Experience
                </dt>
                <dd className="mt-1">7+ Years in product design & frontend</dd>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <FiMail className="h-4 w-4 text-accent-sky" />
              <div>
                <dt className="text-xs uppercase tracking-[0.22em] text-slate-400 dark:text-slate-500">
                  Email
                </dt>
                <dd className="mt-1">hello@alexcarter.studio</dd>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <FiPhone className="h-4 w-4 text-accent-sky" />
              <div>
                <dt className="text-xs uppercase tracking-[0.22em] text-slate-400 dark:text-slate-500">
                  Phone
                </dt>
                <dd className="mt-1">+45 21 45 87 32</dd>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <FiMapPin className="h-4 w-4 text-accent-sky" />
              <div>
                <dt className="text-xs uppercase tracking-[0.22em] text-slate-400 dark:text-slate-500">
                  Location
                </dt>
                <dd className="mt-1">Copenhagen, Denmark · Remote worldwide</dd>
              </div>
            </div>
          </dl>

          <button type="button" className="button-outline mt-2">
            Read More
          </button>
        </motion.div>
      </div>
    </section>
  )
}

