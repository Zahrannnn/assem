import { cv } from '../../profile'
import { Plate } from '../../../components/Plate'
import { Reveal } from '../../../components/Reveal'

import { periodLabel } from '../utils/formatDate'

export function Experience() {
  return (
    <section id="experience" className="relative overflow-hidden px-6 py-[clamp(5rem,10vw,8rem)] md:px-12 lg:px-20">
      <div className="relative z-10 mx-auto w-full max-w-[60rem]">
        <Reveal>
          <Plate id="03">Experience</Plate>
          <h2 className="mt-6 max-w-[18ch] text-[clamp(1.75rem,3.5vw,2.75rem)] font-500 leading-[1.1] text-paper">
            Shipped for paying clients, then interns under the hood.
          </h2>
        </Reveal>

        <div className="mt-12 divide-y divide-rule border-t border-rule">
          {cv.experience.map((exp, i) => (
            <Reveal key={exp.id ?? i} delay={i * 0.08}>
              <div className="group py-8 transition-colors hover:bg-ink-raised/30">
                <div className="grid gap-2 md:grid-cols-[12rem_1fr] md:gap-10">
                  <div className="font-mono text-[0.75rem] uppercase tracking-[0.15em] text-paper-faint transition-colors group-hover:text-coral">
                    {periodLabel(exp.startDate, exp.endDate)}
                  </div>
                  <div>
                    <h3 className="text-[1.1875rem] font-500 leading-[1.3] text-paper">
                      {exp.title}
                    </h3>
                    <div className="mt-1 text-paper-dim">
                      {exp.company}
                      {exp.location ? `, ${exp.location}` : ''}
                    </div>
                    <ul className="mt-4 space-y-2.5">
                      {exp.highlights.map((h, j) => (
                        <li
                          key={j}
                          className="max-w-[65ch] text-[0.9rem] leading-[1.6] text-paper-dim"
                        >
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
