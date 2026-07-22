import Plaque from '../Plaque.jsx';
import Fade from '../Fade.jsx';
import { experience } from '../../data/resume.js';

/**
 * Exhibit II — The Corridor. Each role hangs as an illuminated "framed work"
 * along a gallery corridor: an accession label, the commission, and the notes
 * on what was made there.
 */
export default function Experience() {
  return (
    <section id="experience" className="exhibit corridor" aria-labelledby="experience-title">
      <Plaque numeral="II" kicker="The Corridor" title="Commissions & tenure" id="experience-title" />

      <div className="corridor__works">
        {experience.map((job, i) => (
          <Fade className="frame" key={job.company} delay={i * 0.08}>
            <div className="frame__plate">
              <span className="frame__index">{String(i + 1).padStart(2, '0')}</span>
              {job.current && <span className="frame__badge">On view</span>}
            </div>
            <div className="frame__body">
              <h3 className="frame__role">{job.role}</h3>
              <p className="frame__house">
                {job.company} <span>·</span> {job.location}
              </p>
              <p className="frame__period">{job.period}</p>
              <ul className="frame__notes">
                {job.highlights.map((h, hi) => (
                  <li key={hi}>{h}</li>
                ))}
              </ul>
            </div>
          </Fade>
        ))}
      </div>
    </section>
  );
}
