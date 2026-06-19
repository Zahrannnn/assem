import { cv } from '../../profile'
import { Plate } from '../../../components/Plate'
import { Reveal } from '../../../components/Reveal'


export function Education() {
  return (
    <section id="education" className="relative overflow-hidden px-6 py-[clamp(4rem,8vw,6rem)] md:px-12 lg:px-20">
      <div className="relative z-10 mx-auto w-full max-w-[60rem]">
        <Reveal>
          <Plate id="05">Education</Plate>
          <h2 className="mt-6 max-w-[18ch] text-[clamp(1.5rem,2.5vw,2rem)] font-500 leading-[1.15] text-paper">
            Computer Science foundation and professional full-stack diploma.
          </h2>
        </Reveal>

        <dl className="mt-10 divide-y divide-rule border-y border-rule">
          {cv.education.map((edu, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <div className="group grid gap-2 py-7 transition-colors hover:bg-ink-raised/30 md:grid-cols-[12rem_1fr] md:gap-10">
                <dt className="font-mono text-[0.75rem] uppercase tracking-[0.15em] text-paper-faint transition-colors group-hover:text-coral">
                  {edu.startYear} to {edu.endYear ?? 'Present'}
                </dt>
                <dd>
                  <div className="text-[1.125rem] font-500 text-paper">{edu.institution}</div>
                  <div className="mt-1 text-paper-dim">
                    {edu.degree}
                    {edu.field ? `, ${edu.field}` : ''}
                  </div>
                  {edu.gpa && (
                    <div className="mt-2 font-mono text-[0.8125rem] text-coral">{edu.gpa}</div>
                  )}
                  {edu.notes && (
                    <p className="mt-3 max-w-[65ch] text-[0.9rem] leading-[1.6] text-paper-dim">
                      {edu.notes}
                    </p>
                  )}
                </dd>
              </div>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  )
}
