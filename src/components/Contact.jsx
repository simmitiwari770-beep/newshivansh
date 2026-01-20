import { motion } from 'framer-motion'
import { FiMail, FiSend, FiPhone, FiLinkedin } from 'react-icons/fi'

export function Contact() {
  return (
    <section
      id="contact"
      className="section-padding relative overflow-hidden border-t border-slate-100 bg-slate-50 text-slate-900 dark:border-slate-800/60 dark:bg-navy-950 dark:text-slate-100"
    >
      {/* Ambient background glow */}
      <div className="pointer-events-none absolute inset-0" />

      <div className="container-max relative">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="badge-soft mb-4 inline-flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-accent-sky shadow-glow-sky" />
            Let&apos;s talk
          </p>
          <h2 className="mb-3 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl dark:text-slate-50">
            Have an idea in mind?
          </h2>
          <p className="text-base leading-relaxed text-slate-500 dark:text-slate-400">
            Tell me a bit about your project, and I&apos;ll get back to you within{' '}
            <span className="font-semibold text-slate-900 dark:text-slate-100">24–48 hours</span>{' '}
            with next steps, timelines, and the best way to move forward.
          </p>
        </div>

        <div className="mt-12 grid gap-10 md:grid-cols-[minmax(0,0.95fr)_minmax(0,1.1fr)] md:items-start">
          {/* Left: Contact info + highlights */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="space-y-6"
          >
            <div className="surface-card p-5">
              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-accent-sky/10 text-accent-sky">
                  <FiMail className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">
                    Email
                  </p>
                      <p className="mt-1 text-base font-semibold text-slate-900 dark:text-slate-100">
                    shivansh@sgca.live
                  </p>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    Best for detailed project inquiries and collaboration.
                  </p>
                </div>
              </div>

              <div className="mt-5 grid gap-3 text-sm text-slate-600 dark:text-slate-400">
                <div className="flex items-center gap-3 surface-card-soft px-3.5 py-2.5">
                  <FiPhone className="h-4 w-4 text-accent-sky" />
                  <div className="flex flex-col">
                    <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
                      Phone
                    </span>
                    <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                      +91 63889 03337
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3 surface-card-soft px-3.5 py-2.5">
                  <FiLinkedin className="h-4 w-4 text-accent-sky" />
                  <div className="flex flex-col">
                    <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
                      LinkedIn
                    </span>
                    <a
                      href="https://linkedin.com/in/shivansh-sgca"
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm font-semibold text-slate-900 underline-offset-4 hover:text-accent-sky hover:underline dark:text-slate-100"
                    >
                      linkedin.com/in/shivansh-sgca
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3 surface-card-soft border-dashed border-slate-300/70 px-3.5 py-2.5 dark:border-slate-700/60">
                  <div className="h-8 w-8 rounded-2xl bg-gradient-to-tr from-accent-sky/20 via-accent-cyan/10 to-indigo-400/20" />
                  <div className="flex flex-col">
                    <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
                      Location
                    </span>
                    <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                      Greater Noida, Uttar Pradesh
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid gap-4 text-sm text-slate-500 sm:grid-cols-2 dark:text-slate-400">
                <div className="surface-card-soft px-4 py-3">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
                  Typical response time
                </p>
                <p className="mt-1 text-lg font-semibold text-slate-900 dark:text-slate-100">
                  24–48 hours
                </p>
                <p className="mt-1 text-xs">
                  I read every message carefully and reply with a clear plan.
                </p>
              </div>
              <div className="surface-card-soft px-4 py-3">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
                  Ideal projects
                </p>
                <p className="mt-1 text-lg font-semibold text-slate-900 dark:text-slate-100">
                  SaaS, dashboards & branding
                </p>
                <p className="mt-1 text-xs">
                  From first wireframe to polished, production-ready experiences.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right: Modern contact form */}
          <motion.form
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
            className="relative grid gap-4 surface-card p-6 text-sm"
          >
            {/* subtle gradient border accent */}
            <div className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-inset ring-white/80 dark:ring-white/5" />

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label className="flex items-center justify-between text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">
                  <span>Name</span>
                  <span className="text-[10px] text-accent-sky">Required</span>
                </label>
                <input
                  type="text"
                  placeholder="Alex from Nova Analytics"
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-900 outline-none ring-accent-sky/40 placeholder:text-slate-400 transition focus:border-accent-sky focus:bg-white focus:ring-2 dark:border-slate-700/70 dark:bg-navy-900/60 dark:text-slate-100 dark:placeholder:text-slate-500"
                />
              </div>
              <div className="space-y-1.5">
                <label className="flex items-center justify-between text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">
                  <span>Email</span>
                  <span className="text-[10px] text-accent-sky">Required</span>
                </label>
                <input
                  type="email"
                  placeholder="you@company.com"
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-900 outline-none ring-accent-sky/40 placeholder:text-slate-400 transition focus:border-accent-sky focus:bg-white focus:ring-2 dark:border-slate-700/70 dark:bg-navy-900/60 dark:text-slate-100 dark:placeholder:text-slate-500"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">
                Project Type
              </label>
              <input
                type="text"
                placeholder="SaaS dashboard, design system, marketing website..."
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-900 outline-none ring-accent-sky/40 placeholder:text-slate-400 transition focus:border-accent-sky focus:bg-white focus:ring-2 dark:border-slate-700/70 dark:bg-navy-900/60 dark:text-slate-100 dark:placeholder:text-slate-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="flex items-center justify-between text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">
                <span>Project Details</span>
                <span className="text-[10px] text-slate-400 dark:text-slate-500">
                  Timelines, goals, budget range, anything helpful
                </span>
              </label>
              <textarea
                rows={4}
                placeholder="Share as much context as you like so I can come prepared with ideas."
                className="w-full resize-none rounded-2xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-900 outline-none ring-accent-sky/40 placeholder:text-slate-400 transition focus:border-accent-sky focus:bg-white focus:ring-2 dark:border-slate-700/70 dark:bg-navy-900/60 dark:text-slate-100 dark:placeholder:text-slate-500"
              />
            </div>

            <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <motion.button
                type="button"
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.97, y: 0 }}
                className="button-primary relative w-full justify-center gap-2 overflow-hidden sm:w-auto"
              >
                <span className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-accent-sky/20 via-accent-cyan/10 to-accent-sky/20 opacity-0 transition group-hover:opacity-100" />
                <FiSend className="h-4 w-4" />
                <span>Send Message</span>
              </motion.button>
              <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                No spam, ever. I&apos;ll use your details only to reply to your message.
              </p>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  )
}

