import Reveal from '../Reveal.jsx';
import { profile } from '../../data/resume.js';

export default function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <Reveal as="p" className="section__eyebrow">
        01 — About
      </Reveal>
      <Reveal as="h2" className="section__title" id="about-title" delay={0.05}>
        Building production-grade systems, end&nbsp;to&nbsp;end
      </Reveal>

      <div className="about__grid">
        <Reveal className="about__lead" delay={0.1}>
          <p>{profile.tagline}</p>
          <p>{profile.summary}</p>
        </Reveal>

        <Reveal className="about__facts card" delay={0.15}>
          <dl>
            <div>
              <dt>Role</dt>
              <dd>{profile.title}</dd>
            </div>
            <div>
              <dt>Location</dt>
              <dd>{profile.location}</dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </dd>
            </div>
            <div>
              <dt>Phone</dt>
              <dd>
                <a href={`tel:${profile.phoneHref}`}>{profile.phone}</a>
              </dd>
            </div>
            <div>
              <dt>LinkedIn</dt>
              <dd>
                <a href={profile.linkedin.url} target="_blank" rel="noreferrer">
                  {profile.linkedin.label}
                </a>
              </dd>
            </div>
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
