import Plaque from '../Plaque.jsx';
import Fade from '../Fade.jsx';
import { skills } from '../../data/resume.js';

/**
 * Exhibit III — Instruments & Materials. The toolkit shown as a wall of
 * labelled specimen cases, one per discipline, each holding its materials.
 */
export default function Skills() {
  return (
    <section id="skills" className="exhibit materials" aria-labelledby="skills-title">
      <Plaque numeral="III" kicker="Instruments & Materials" title="The working toolkit" id="skills-title" />

      <div className="materials__wall">
        {skills.map((group, gi) => (
          <Fade className="case" key={group.group} delay={gi * 0.06}>
            <div className="case__head">
              <span className="case__no">{String(gi + 1).padStart(2, '0')}</span>
              <h3>{group.group}</h3>
            </div>
            <ul className="case__items">
              {group.items.map((item) => (
                <li key={item} data-cursor>
                  {item}
                </li>
              ))}
            </ul>
          </Fade>
        ))}
      </div>
    </section>
  );
}
