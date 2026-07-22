import Plaque from '../Plaque.jsx';
import Fade from '../Fade.jsx';
import { projects } from '../../data/resume.js';

/**
 * Exhibit IV — The Collection. Acquired works on spotlit pedestals: each a
 * piece with a title, provenance tag, description, materials and a link to
 * view it in the wild.
 */
export default function Projects() {
  return (
    <section id="projects" className="exhibit collection" aria-labelledby="projects-title">
      <Plaque numeral="IV" kicker="The Collection" title="Selected works" id="projects-title" />

      <div className="collection__grid">
        {projects.map((p, i) => (
          <Fade className="piece" key={p.name} delay={i * 0.08}>
            <div className="piece__pedestal" aria-hidden="true">
              <span className="piece__glow" />
            </div>
            <div className="piece__label">
              <span className="piece__tag">{p.tag}</span>
              <h3 className="piece__name">{p.name}</h3>
              <p className="piece__desc">{p.description}</p>
              <ul className="piece__stack">
                {p.stack.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
              <a className="piece__link" href={p.link.url} target="_blank" rel="noreferrer" data-cursor>
                <span>View the work</span>
                <em>{p.link.label}</em>
              </a>
            </div>
          </Fade>
        ))}
      </div>
    </section>
  );
}
