import Reveal from '../Reveal.jsx';
import { education } from '../../data/resume.js';

export default function Education() {
  return (
    <section id="education" className="section" aria-labelledby="education-title">
      <Reveal as="p" className="section__eyebrow">
        05 — Education
      </Reveal>
      <Reveal as="h2" className="section__title" id="education-title" delay={0.05}>
        Academic foundation
      </Reveal>

      <div className="education__grid">
        {education.map((e) => (
          <Reveal className="education__item card" key={e.degree}>
            <div className="education__cap" aria-hidden="true">
              🎓
            </div>
            <div>
              <h3>{e.degree}</h3>
              <p>
                {e.institution} · {e.location}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
