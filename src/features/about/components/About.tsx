import { cv } from '../../profile'
import type { Expertise } from '../../profile'
import { Plate } from '../../../components/Plate'
import { Reveal } from '../../../components/Reveal'

import { iconMap } from '../constants/icons'
import { Server } from 'lucide-react'

export function About() {
  return (
    <section id="about" className="relative overflow-hidden px-6 py-[clamp(5rem,10vw,8rem)] md:px-12 lg:px-20">
      <div className="relative z-10 mx-auto w-full max-w-[88rem]">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-24">
          <Reveal>
            <Plate id="01">About</Plate>
            <h2 className="mt-6 max-w-[16ch] text-[clamp(1.5rem,2.5vw,2rem)] font-500 leading-[1.15] text-paper">
              Engineer who ships, not one who talks about shipping.
            </h2>
            <div className="mt-8 space-y-4 text-paper-dim">
              {cv.bio?.map((para, i) => (
                <p key={i} className="max-w-[55ch]">
                  {para}
                </p>
              ))}
              <div className="pt-4 font-mono text-[0.75rem] uppercase tracking-[0.15em] text-paper-faint">
                {cv.languages?.map((l) => `${l.name}: ${l.level}`).join(' · ')}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.15} className="lg:pt-14">
            <p className="mb-8 max-w-[40ch] font-mono text-[0.75rem] uppercase tracking-[0.18em] text-paper-faint">
              Domains of practice
            </p>
            <dl className="divide-y divide-rule border-y border-rule">
              {cv.expertise.map((exp: Expertise, i) => {
                const Icon = iconMap[exp.icon ?? 'Server'] ?? Server
                return (
                  <Reveal key={exp.label} delay={0.2 + i * 0.08} y={16}>
                    <div className="group grid grid-cols-[auto_1fr] gap-4 py-6 transition-colors hover:bg-ink-raised/40">
                      <Icon className="h-4 w-4 text-coral transition-transform group-hover:scale-110" aria-hidden />
                      <div>
                        <dt className="text-[1.0625rem] font-500 text-paper">{exp.label}</dt>
                        <dd className="mt-1 max-w-[55ch] text-[0.9rem] leading-[1.5] text-paper-dim">
                          {exp.description}
                        </dd>
                      </div>
                    </div>
                  </Reveal>
                )
              })}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
