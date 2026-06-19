import { useEffect, useState } from 'react'
import { navLinks } from '../features/profile'

const sectionIds = navLinks.map((l) => l.href.slice(1))

export function StatusBar() {
  const [activeSection, setActiveSection] = useState('about')
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    let ticking = false

    const update = () => {
      ticking = false

      const scrollY = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      setScrollProgress(docHeight > 0 ? Math.round((scrollY / docHeight) * 100) : 0)

      let current = sectionIds[0]
      for (const id of sectionIds) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= 120) {
          current = id
        }
      }
      setActiveSection(current)
    }

    const onScroll = () => {
      if (!ticking) {
        ticking = true
        requestAnimationFrame(update)
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    update()

    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-rule bg-ink/85 backdrop-blur-md">
      <div className="flex items-center gap-4 px-6 py-2.5 md:px-12 lg:px-20">
        <div className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-coral" aria-hidden />
          <span className="font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-paper-dim">
            live
          </span>
        </div>

        <span className="hidden font-mono text-[0.6875rem] uppercase tracking-[0.15em] text-paper-faint sm:inline">
          ao / {activeSection}
        </span>

        <div className="ml-auto hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`font-mono text-[0.6875rem] uppercase tracking-[0.12em] transition-colors ${
                activeSection === link.href.slice(1)
                  ? 'text-coral'
                  : 'text-paper-dim hover:text-paper'
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="ml-auto flex items-center gap-2 md:ml-4">
          <div className="h-px w-16 overflow-hidden bg-rule md:w-24">
            <div
              className="h-full bg-coral transition-all duration-150"
              style={{ width: `${scrollProgress}%` }}
            />
          </div>
          <span className="font-mono text-[0.6875rem] text-paper-faint">
            {String(scrollProgress).padStart(3, '0')}%
          </span>
        </div>
      </div>
    </header>
  )
}
