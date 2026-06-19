import { cv } from '../../profile'
import { Plate } from '../../../components/Plate'
import { Reveal } from '../../../components/Reveal'
import { CleanArchitectureDiagram } from './diagrams/CleanArchitectureDiagram'
import { diagrams } from '../constants/diagrams'
import { ProjectSpread } from './ProjectSpread'

export function Projects() {
  return (
    <section id="projects" className="relative overflow-hidden px-6 py-[clamp(5rem,12vw,9rem)] md:px-12 lg:px-20">
      <div className="relative z-10 mx-auto w-full max-w-[88rem]">
        <Reveal>
          <Plate id="02">Projects · case files</Plate>
          <h2 className="mt-6 max-w-[20ch] text-[clamp(1.75rem,3.5vw,2.75rem)] font-500 leading-[1.1] text-paper">
            Four shipped systems, each architected end to end.
          </h2>
        </Reveal>

        <div className="mt-16 divide-y divide-rule border-y border-rule">
          {cv.projects.map((project, i) => (
            <ProjectSpread
              key={project.id ?? i}
              project={project}
              index={i}
              Diagram={diagrams[project.id ?? '01'] ?? CleanArchitectureDiagram}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
