import { cv } from '../features/profile'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-rule px-6 py-12 md:px-12 lg:px-20">
      <div className="mx-auto flex w-full max-w-[88rem] flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div className="font-mono text-[0.6875rem] uppercase tracking-[0.15em] text-paper-faint">
          end of file · {cv.person.name} · {year}
        </div>
        <a
          href="http://linkedin.com/in/mohamed-zahran-383859222/"
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-[0.6875rem] text-paper-faint transition-colors hover:text-paper"
        >
          built by Mohamed Zahran
        </a>
      </div>
    </footer>
  )
}
