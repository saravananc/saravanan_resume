import Plaque from '../Plaque.jsx';
import Fade from '../Fade.jsx';
import { education } from '../../data/resume.js';

/**
 * Exhibit V — Provenance. The academic origin, presented as an archival
 * record card.
 */
export default function Education() {
  return (
    <section id="education" className="exhibit provenance" aria-labelledby="education-title">
      <Plaque numeral="V" kicker="Provenance" title="Origin & training" id="education-title" />

      {education.map((e) => (
        <Fade className="record" key={e.degree}>
          <span className="record__seal" aria-hidden="true">
            ✦
          </span>
          <div className="record__body">
            <h3>{e.degree}</h3>
            <p>
              {e.institution} <span>·</span> {e.location}
            </p>
          </div>
        </Fade>
      ))}
    </section>
  );
}
