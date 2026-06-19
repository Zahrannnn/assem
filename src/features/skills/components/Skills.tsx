import { cv } from '../../profile'
import { Plate } from '../../../components/Plate'
import { Reveal } from '../../../components/Reveal'


export function Skills() {
  return (
    <section id="skills" className="relative overflow-hidden px-6 py-[clamp(4rem,8vw,6rem)] md:px-12 lg:px-20">
      <div className="relative z-10 mx-auto w-full max-w-[88rem]">
        <Reveal>
          <Plate id="04">Stack · manifest</Plate>
          <h2 className="mt-6 max-w-[18ch] text-[clamp(1.5rem,2.5vw,2rem)] font-500 leading-[1.15] text-paper">
            Technologies used to ship and maintain production systems.
          </h2>
        </Reveal>

        <div className="mt-10 border-t border-rule font-mono text-[0.8125rem] leading-[1.9] text-paper-dim">
          {cv.skillGroups.map((group, i) => (
            <Reveal key={group.category} delay={i * 0.06} y={14}>
              <div className="group grid grid-cols-1 gap-1 border-b border-rule py-4 transition-colors hover:bg-ink-raised/30 md:grid-cols-[14rem_1fr] md:gap-8">
                <span className="uppercase tracking-[0.12em] text-paper transition-colors group-hover:text-coral">{group.category}</span>
                <span className="text-paper-dim">
                  {group.skills.map((s) => (
                    <span key={s} className="mr-1.5 inline-block transition-colors group-hover:text-paper">
                      {s}
                      <span className="ml-1.5 text-coral">·</span>
                    </span>
                  ))}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
