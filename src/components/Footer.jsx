import { FiDribbble, FiGithub, FiLinkedin, FiTwitter } from 'react-icons/fi'

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white text-slate-900 dark:border-subtle dark:bg-navy-950 dark:text-slate-100">
      <div className="container-max flex flex-col gap-8 py-10 md:flex-row md:items-center md:justify-between">
        <div className="space-y-3">
          <h3 className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
            Shivansh
          </h3>
          <p className="text-[0.75rem] font-semibold tracking-[0.22em] text-slate-500 uppercase dark:text-slate-400">
            Full Stack Developer
          </p>
          <p className="max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Building modern web applications, business systems, and media experiences that connect
            technology, design, and music.
          </p>
          <div className="mt-2 space-y-1 text-sm text-slate-600 dark:text-slate-400">
            <p>
              Email:{' '}
              <span className="font-medium text-slate-900 dark:text-slate-100">
                shivansh@sgca.live
              </span>
            </p>
            <p>
              Phone:{' '}
              <span className="font-medium text-slate-900 dark:text-slate-100">
                +91 63889 03337
              </span>
            </p>
            <p>
              LinkedIn:{' '}
              <span className="font-medium text-slate-900 dark:text-slate-100">
                linkedin.com/in/shivansh-sgca
              </span>
            </p>
          </div>
        </div>

          <div className="flex flex-col items-start gap-4 md:items-end">
            <button
              type="button"
              className="button-primary w-max gap-2 text-[0.7rem]"
            onClick={() => {
              const el = document.querySelector('#contact')
              if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
            }}
          >
            Contact
          </button>
          <div className="flex gap-3">
            {[FiDribbble, FiGithub, FiLinkedin, FiTwitter].map((Icon) => (
              <button
                key={Icon.displayName || Icon.name}
                type="button"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-slate-600 transition-colors hover:border-accent-sky hover:text-accent-sky dark:border-slate-700/70 dark:bg-navy-900/80 dark:text-slate-300"
              >
                <Icon className="h-4 w-4" />
              </button>
            ))}
          </div>
            <p className="text-xs text-slate-500 dark:text-slate-500/80">
            © {new Date().getFullYear()} Shivansh. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

