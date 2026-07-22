import Plaque from '../Plaque.jsx';
import Fade from '../Fade.jsx';
import { profile } from '../../data/resume.js';

const channels = [
  { label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { label: 'Telephone', value: profile.phone, href: `tel:${profile.phoneHref}` },
  { label: 'LinkedIn', value: profile.linkedin.label, href: profile.linkedin.url, external: true },
  { label: 'Located', value: profile.location, href: null },
];

/**
 * Exhibit VI — The Guestbook. The closing room: an invitation to correspond,
 * with every channel laid out like a signed register.
 */
export default function Contact() {
  return (
    <section id="contact" className="exhibit guestbook" aria-labelledby="contact-title">
      <Plaque numeral="VI" kicker="The Guestbook" title="Sign the register" id="contact-title" />

      <Fade className="guestbook__lead">
        <p>
          The archive is always open to new commissions and collaborations. Leave a note — correspondence
          is usually answered within a day.
        </p>
      </Fade>

      <Fade className="guestbook__cta" delay={0.08}>
        <a className="btn-archive btn-archive--solid" href={`mailto:${profile.email}`} data-cursor>
          Write to the curator
        </a>
        <a
          className="btn-archive btn-archive--line"
          href={profile.linkedin.url}
          target="_blank"
          rel="noreferrer"
          data-cursor
        >
          Enter via LinkedIn
        </a>
      </Fade>

      <Fade className="guestbook__register" delay={0.14}>
        {channels.map((c) => (
          <div className="register-row" key={c.label}>
            <span className="register-row__label">{c.label}</span>
            <span className="register-row__dots" aria-hidden="true" />
            {c.href ? (
              <a
                href={c.href}
                target={c.external ? '_blank' : undefined}
                rel={c.external ? 'noreferrer' : undefined}
                data-cursor
              >
                {c.value}
              </a>
            ) : (
              <span>{c.value}</span>
            )}
          </div>
        ))}
      </Fade>

      <footer className="archive-footer">
        <span>The Archive</span>
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <span>React · Three.js · GSAP</span>
      </footer>
    </section>
  );
}
