import Reveal from '../Reveal.jsx';
import { profile } from '../../data/resume.js';

const channels = [
  { label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { label: 'Phone', value: profile.phone, href: `tel:${profile.phoneHref}` },
  { label: 'LinkedIn', value: profile.linkedin.label, href: profile.linkedin.url, external: true },
  { label: 'Location', value: profile.location, href: null },
];

export default function Contact() {
  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <Reveal as="p" className="section__eyebrow">
        06 — Contact
      </Reveal>
      <Reveal as="h2" className="section__title contact__title" id="contact-title" delay={0.05}>
        Let&apos;s build something <span className="gradient-text">great together</span>
      </Reveal>

      <Reveal className="contact__lead" delay={0.1}>
        <p>
          I&apos;m open to full-stack roles and interesting collaborations. The fastest way to reach
          me is email — I usually reply within a day.
        </p>
      </Reveal>

      <Reveal className="contact__actions" delay={0.15}>
        <a className="btn btn--primary" href={`mailto:${profile.email}`}>
          Say hello
        </a>
        <a className="btn btn--ghost" href={profile.linkedin.url} target="_blank" rel="noreferrer">
          Connect on LinkedIn
        </a>
      </Reveal>

      <Reveal className="contact__grid" delay={0.2}>
        {channels.map((c) => (
          <div className="contact__card card" key={c.label}>
            <span className="contact__label">{c.label}</span>
            {c.href ? (
              <a
                href={c.href}
                target={c.external ? '_blank' : undefined}
                rel={c.external ? 'noreferrer' : undefined}
              >
                {c.value}
              </a>
            ) : (
              <span>{c.value}</span>
            )}
          </div>
        ))}
      </Reveal>

      <footer className="footer">
        <p>
          © {new Date().getFullYear()} {profile.name}. Designed & built with React, React Three
          Fiber & Framer Motion.
        </p>
      </footer>
    </section>
  );
}
