import { motion } from 'framer-motion'
import { FiFigma, FiCode, FiSmartphone, FiZap } from 'react-icons/fi'

const services = [
  {
    icon: FiCode,
    title: 'Full Stack Development',
    description:
      'End-to-end web and mobile applications with clean architecture, MySQL databases, custom APIs, and secure payment integration.',
  },
  {
    icon: FiSmartphone,
    title: 'Business Applications & ERP',
    description:
      'HRMS, hotel booking, accounting, ERP and visitor management systems tailored to real business workflows.',
  },
  {
    icon: FiFigma,
    title: 'UI/UX & Creative Design',
    description:
      'Modern, minimal interfaces, wireframes, and prototypes that balance usability with strong visual identity.',
  },
  {
    icon: FiZap,
    title: 'Music & Visual Production',
    description:
      'Verified-artist level music production, video editing and motion graphics for brands and creators.',
  },
]

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

export function Services() {
  return (
    <section
      id="services"
      className="section-padding border-t border-slate-100 bg-white text-slate-900 dark:border-slate-800/60 dark:bg-navy-950 dark:text-slate-100"
    >
      <div className="container-max">
        <div className="mb-12 flex flex-col items-start gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="badge-soft mb-4">What I Do</p>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl dark:text-slate-50">
              Building products, platforms,
              <br />
              and creative experiences.
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-slate-500 dark:text-slate-400">
            From startup platforms to enterprise tools and music projects, I bridge development,
            design and content to ship complete, real-world solutions.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-4"
        >
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <motion.article
                key={service.title}
                variants={cardVariants}
                whileHover={{
                  y: -8,
                  borderColor: 'rgba(56,189,248,0.9)',
                  boxShadow: '0 0 45px rgba(56,189,248,0.45)',
                }}
                className="group relative h-full overflow-hidden surface-card p-6 md:p-7 hover:shadow-lg"
              >
                <div className="absolute inset-0 bg-gradient-to-b from-accent-sky/0 via-accent-sky/0 to-accent-sky/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="relative space-y-4">
                  <div className="inline-flex rounded-2xl bg-slate-100 p-3 text-accent-sky shadow-inner shadow-slate-200 transition-colors duration-300 group-hover:bg-gradient-to-tr group-hover:from-accent-sky/10 group-hover:to-accent-cyan/20 dark:bg-navy-900/80 dark:shadow-navy-900/60">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                    {service.title}
                  </h3>
                  <p className="text-base leading-relaxed text-slate-500 dark:text-slate-400">
                    {service.description}
                  </p>
                  <button
                    type="button"
                    className="mt-2 text-xs font-semibold uppercase tracking-[0.22em] text-accent-sky/80 transition group-hover:text-accent-sky"
                  >
                    Explore Details
                  </button>
                </div>
                <div className="pointer-events-none absolute -right-10 -top-10 h-24 w-24 rounded-full bg-accent-sky/5 blur-3xl group-hover:bg-accent-cyan/10" />
              </motion.article>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}

