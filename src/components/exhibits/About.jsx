import Plaque from '../Plaque.jsx';
import Fade from '../Fade.jsx';
import { profile } from '../../data/resume.js';

/**
 * Exhibit I — Curator's Note. The summary presented as gallery wall-text,
 * with a hairline "specimen card" of vital details beside it.
 */
export default function About() {
  return (
    <section id="about" className="exhibit about" aria-labelledby="about-title">
      <Plaque numeral="I" kicker="Curator's Note" title="On the maker" id="about-title" />

      <div className="about__body">
        <Fade className="about__note">
          <p className="about__lead">{profile.tagline}</p>
          <p>{profile.summary}</p>
        </Fade>

        <Fade className="about__card" delay={0.1}>
          <span className="about__card-title">Vital details</span>
          <dl>
            <div>
              <dt>Discipline</dt>
              <dd>{profile.title}</dd>
            </div>
            <div>
              <dt>Based in</dt>
              <dd>{profile.location}</dd>
            </div>
            <div>
              <dt>Correspondence</dt>
              <dd>
                <a href={`mailto:${profile.email}`} data-cursor>
                  {profile.email}
                </a>
              </dd>
            </div>
            <div>
              <dt>Telephone</dt>
              <dd>
                <a href={`tel:${profile.phoneHref}`} data-cursor>
                  {profile.phone}
                </a>
              </dd>
            </div>
            <div>
              <dt>Register</dt>
              <dd>
                <a href={profile.linkedin.url} target="_blank" rel="noreferrer" data-cursor>
                  {profile.linkedin.label}
                </a>
              </dd>
            </div>
          </dl>
        </Fade>
      </div>
    </section>
  );
}
