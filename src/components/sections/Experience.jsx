import Reveal from '../Reveal.jsx';
import { experience } from '../../data/resume.js';

export default function Experience() {
  return (
    <section id="experience" className="section" aria-labelledby="experience-title">
      <Reveal as="p" className="section__eyebrow">
        03 — Experience
      </Reveal>
      <Reveal as="h2" className="section__title" id="experience-title" delay={0.05}>
        Where I&apos;ve made an impact
      </Reveal>

      <ol className="timeline">
        {experience.map((job, i) => (
          <Reveal as="li" className="timeline__item" key={job.company} delay={0.05 * i}>
            <div className="timeline__marker">
              <span className={job.current ? 'is-current' : ''} />
            </div>
            <div className="timeline__content card">
              <div className="timeline__head">
                <div>
                  <h3>{job.role}</h3>
                  <p className="timeline__company">
                    {job.company} · {job.location}
                  </p>
                </div>
                <span className="timeline__period">
                  {job.current && <span className="timeline__now">Now</span>}
                  {job.period}
                </span>
              </div>
              <ul className="timeline__highlights">
                {job.highlights.map((h, hi) => (
                  <li key={hi}>{h}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
