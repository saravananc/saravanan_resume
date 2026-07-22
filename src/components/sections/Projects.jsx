import Reveal from '../Reveal.jsx';
import TiltCard from '../TiltCard.jsx';
import { projects } from '../../data/resume.js';

export default function Projects() {
  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <Reveal as="p" className="section__eyebrow">
        04 — Open Source & Projects
      </Reveal>
      <Reveal as="h2" className="section__title" id="projects-title" delay={0.05}>
        Things I&apos;ve shipped & given back
      </Reveal>

      <div className="projects__grid">
        {projects.map((p, i) => (
          <Reveal key={p.name} delay={0.06 * i}>
            <TiltCard className="project">
              <div className="project__top">
                <span className="project__tag">{p.tag}</span>
                <span className="project__icon" aria-hidden="true">
                  ↗
                </span>
              </div>
              <h3 className="project__name">{p.name}</h3>
              <p className="project__desc">{p.description}</p>
              <ul className="project__stack">
                {p.stack.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
              <a className="project__link" href={p.link.url} target="_blank" rel="noreferrer">
                {p.link.label}
              </a>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
