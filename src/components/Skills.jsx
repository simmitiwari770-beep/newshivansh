import { motion } from 'framer-motion'

const skills = [
  { label: 'Full Stack Web Development (PHP, JS, MySQL)', value: 92 },
  { label: 'Custom APIs & Payment Gateways', value: 88 },
  { label: 'UI/UX Design & Prototyping', value: 86 },
  { label: 'Music Production & Video Editing', value: 90 },
]

export function Skills() {
  return (
    <section
      id="skills"
      className="section-padding border-t border-slate-100 bg-white text-slate-900 dark:border-slate-800/60 dark:bg-navy-900 dark:text-slate-100"
    >
      <div className="container-max">
        <div className="mb-10 max-w-2xl">
          <p className="badge-soft mb-4">Skills</p>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl dark:text-slate-50">
            Core skills across development,
            <br />
            design and media.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-500 dark:text-slate-400">
            A focused set of technologies and tools I use to ship products end-to-end, from backend
            logic and APIs to UI, media and deployment.
          </p>
        </div>

        <div className="surface-card p-6 md:p-8">
          <div className="grid gap-6 md:grid-cols-2 md:gap-10">
            {skills.map((skill, index) => (
              <div key={skill.label}>
                <div className="mb-2 flex items-center justify-between text-sm font-medium text-slate-700 dark:text-slate-300">
                  <span>{skill.label}</span>
                  <span>{skill.value}%</span>
                </div>
                <div className="h-2 rounded-full bg-slate-200 dark:bg-navy-950">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.value}%` }}
                    viewport={{ once: true, amount: 0.7 }}
                    transition={{ duration: 0.9, ease: 'easeOut', delay: index * 0.1 }}
                    className="h-2 rounded-full bg-gradient-to-r from-accent-sky to-accent-cyan"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

