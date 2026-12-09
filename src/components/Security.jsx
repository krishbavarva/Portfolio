import { security } from '../data.js'
import SectionHeading from './SectionHeading.jsx'
import ProjectCard from './ProjectCard.jsx'
import Reveal from './Reveal.jsx'
import Card from './ui/Card.jsx'

export default function Security() {
  return (
    <section id="security" className="mx-auto max-w-page px-6 md:px-10 py-20">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <SectionHeading index="03" label="Security" title="Learning cybersecurity" />
        <Reveal as="p" delay={120} className="max-w-sm font-hand text-xl leading-snug text-pencil/80">
          {security.intro}
        </Reveal>
      </div>

      <div className="mt-14 grid gap-12 md:grid-cols-2 md:gap-10">
        {security.projects.map((p, i) => (
          <Reveal key={p.title} delay={(i % 2) * 120}>
            <ProjectCard project={p} index={i} />
          </Reveal>
        ))}
      </div>

      {/* Post-it pinned under the projects */}
      <Reveal delay={150} className="mt-14 flex justify-center">
        <Card
          tone="postit"
          decoration="tack"
          className="w-full max-w-xl -rotate-1 p-6 pt-8 shadow-hard transition-transform duration-100 hover:rotate-1"
        >
          <h3 className="text-2xl">Where I'm learning it</h3>
          <ul className="mt-3 space-y-1.5">
            {security.learning.map((item) => (
              <li key={item} className="flex items-baseline gap-2 text-lg">
                <span className="text-marker" aria-hidden>
                  •
                </span>
                {item}
              </li>
            ))}
          </ul>
        </Card>
      </Reveal>
    </section>
  )
}
