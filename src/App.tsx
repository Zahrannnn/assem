import { Suspense, lazy, useState } from 'react'
import { AnimatePresence } from 'motion/react'
import { Preloader } from './features/preloader'
import { StatusBar } from './components/StatusBar'
import { Footer } from './components/Footer'
import { GrainOverlay } from './components/GrainOverlay'
import { CustomCursor } from './components/CustomCursor'
import { useSmoothScroll } from './lib/useSmoothScroll'
import { Hero } from './features/hero'

const About = lazy(() => import('./features/about').then((m) => ({ default: m.About })))
const Experience = lazy(() =>
  import('./features/experience').then((m) => ({ default: m.Experience }))
)
const Projects = lazy(() =>
  import('./features/projects').then((m) => ({ default: m.Projects }))
)
const Skills = lazy(() => import('./features/skills').then((m) => ({ default: m.Skills })))
const Education = lazy(() =>
  import('./features/education').then((m) => ({ default: m.Education }))
)
const Contact = lazy(() => import('./features/contact').then((m) => ({ default: m.Contact })))

function App() {
  const [booted, setBooted] = useState(false)
  useSmoothScroll()

  return (
    <>
      <AnimatePresence>
        {!booted && <Preloader key="preloader" onComplete={() => setBooted(true)} />}
      </AnimatePresence>
      <GrainOverlay />
      <CustomCursor />
      <StatusBar />
      <main>
        <Hero started={booted} />
        <Suspense fallback={<SectionFallback />}>
          <About />
          <Experience />
          <Projects />
          <Skills />
          <Education />
          <Contact />
        </Suspense>
      </main>
      <Footer />
    </>
  )
}

function SectionFallback() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <span className="font-mono text-[0.75rem] uppercase tracking-[0.2em] text-paper-faint">
        loading
      </span>
    </div>
  )
}

export default App
