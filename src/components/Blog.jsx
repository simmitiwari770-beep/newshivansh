import { motion } from 'framer-motion'

const posts = [
  {
    title: 'PHP & MySQL Training – Infosys Springboard',
    category: 'Backend & Databases',
    date: '2024',
    credentialUrl: '#',
  },
  {
    title: 'Data Analysis & DSA Using Python – DataFlair',
    category: 'Python & Data',
    date: '2024',
    credentialUrl: '#',
  },
  {
    title: 'OpenCV & Computer Vision with Python – DataFlair',
    category: 'Computer Vision',
    date: '2024',
    credentialUrl: '#',
  },
  {
    title: 'Adobe Premiere Pro Advanced – Infosys Springboard',
    category: 'Video Editing',
    date: '2024',
    credentialUrl: '#',
  },
  {
    title: 'Introduction to Cyber Security – DataFlair',
    category: 'Security',
    date: '2024',
    credentialUrl: '#',
  },
  {
    title: 'HTML, PHP & SQL Certifications – DataFlair',
    category: 'Web Foundations',
    date: '2024',
    credentialUrl: '#',
  },
]

export function Blog() {
  return (
    <section
      id="blog"
      className="section-padding border-t border-slate-100 bg-slate-50 text-slate-900 dark:border-slate-800/60 dark:bg-navy-900 dark:text-slate-100"
    >
      <div className="container-max">
        <div className="mb-10 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="badge-soft mb-4">Certifications</p>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl dark:text-slate-50">
              Learning that backs
              <br />
              hands-on experience.
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-slate-500 dark:text-slate-400">
            A snapshot of courses and certifications across development, data, security and media
            tools.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {posts.map((post, index) => (
            <motion.article
              key={post.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.6, ease: 'easeOut', delay: index * 0.08 }}
              whileHover={{ y: -8, transition: { duration: 0.25 } }}
              className="group relative flex h-full flex-col overflow-hidden surface-card hover:border-accent-sky/70 hover:shadow-lg"
            >
              <div className="flex flex-1 flex-col p-6">
                <p className="inline-flex w-max rounded-full bg-slate-100 px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-accent-sky dark:bg-navy-900/80">
                  {post.category}
                </p>
                <h3 className="mt-4 text-base font-semibold text-slate-900 transition-colors duration-300 group-hover:text-accent-sky dark:text-slate-100">
                  {post.title}
                </h3>

                <div className="mt-4 flex items-center justify-between text-sm text-slate-500 dark:text-slate-400">
                  <span>{post.date}</span>
                  <a
                    href={post.credentialUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 translate-y-1"
                  >
                    <span className="inline-flex items-center gap-1 rounded-full border border-accent-sky/50 bg-accent-sky/5 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-accent-sky hover:bg-accent-sky hover:text-white">
                      Show Credential
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-3 w-3"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M14 3h7m0 0v7m0-7L10 14"
                        />
                      </svg>
                    </span>
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

