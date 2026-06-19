import { Globe, Mail, MapPin, Phone } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '../../../components/BrandIcons'
import { cv, militaryStatus } from '../../profile'
import { Plate } from '../../../components/Plate'
import { Reveal } from '../../../components/Reveal'

import { ContactItem } from './ContactItem'
import { CopyButton } from './CopyButton'
import { useCopyToClipboard } from '../hooks/useCopyToClipboard'
import { stripProtocol } from '../utils/stripProtocol'

export function Contact() {
  const { copied, copy } = useCopyToClipboard()

  return (
    <section id="contact" className="relative overflow-hidden px-6 py-[clamp(5rem,12vw,9rem)] md:px-12 lg:px-20">
      <div className="relative z-10 mx-auto w-full max-w-[60rem]">
        <Reveal>
          <Plate id="06">Contact</Plate>
        </Reveal>

        <Reveal delay={0.08}>
          <h2 className="mt-8 max-w-[14ch] text-[clamp(2rem,5vw,3.5rem)] font-700 leading-[1.0] text-paper">
            Let's build something that holds up.
          </h2>
        </Reveal>

        <Reveal delay={0.15}>
          <p className="mt-6 max-w-[50ch] text-[1.0625rem] leading-[1.5] text-paper-dim">
            Open to backend and full-stack roles. Available for freelance backend work. Reach out if you need systems that ship and stay standing.
          </p>
        </Reveal>

        <Reveal delay={0.22}>
          <dl className="mt-12 divide-y divide-rule border-y border-rule">
            <ContactItem
              label="email"
              value={cv.contact.email}
              icon={<Mail className="h-4 w-4" aria-hidden />}
              action={
                <CopyButton
                  copied={copied === 'email'}
                  onClick={() => copy(cv.contact.email, 'email')}
                />
              }
            />
            <ContactItem
              label="phone"
              value={cv.contact.phone ?? ''}
              icon={<Phone className="h-4 w-4" aria-hidden />}
              action={
                cv.contact.phone ? (
                  <CopyButton
                    copied={copied === 'phone'}
                    onClick={() => copy(cv.contact.phone!, 'phone')}
                  />
                ) : null
              }
            />
            <ContactItem
              label="location"
              value={cv.person.location ?? ''}
              icon={<MapPin className="h-4 w-4" aria-hidden />}
            />
            <ContactItem
              label="github"
              value={stripProtocol(cv.contact.github)}
              icon={<GithubIcon className="h-4 w-4" />}
              link={cv.contact.github}
            />
            <ContactItem
              label="linkedin"
              value={stripProtocol(cv.contact.linkedin)}
              icon={<LinkedinIcon className="h-4 w-4" />}
              link={cv.contact.linkedin}
            />
            <ContactItem
              label="website"
              value={stripProtocol(cv.contact.website)}
              icon={<Globe className="h-4 w-4" aria-hidden />}
              link={cv.contact.website}
            />
          </dl>
        </Reveal>

        <Reveal delay={0.3}>
          <div className="mt-10 font-mono text-[0.75rem] uppercase tracking-[0.15em] text-paper-faint">
            {militaryStatus}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
