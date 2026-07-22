import { useState } from 'react';
import { profile, sections } from '../data/resume.js';
import { useStore } from '../store/useStore.js';

/** Top navigation bar with a mobile menu. Uses in-page anchor links. */
export default function Navbar() {
  const active = useStore((s) => s.activeSection);
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar">
      <a className="navbar__brand" href="#hero" onClick={() => setOpen(false)}>
        <span className="navbar__mark">{profile.initials}</span>
        <span className="navbar__name">{profile.name}</span>
      </a>

      <nav className={`navbar__links ${open ? 'is-open' : ''}`} aria-label="Primary">
        {sections.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            className={active === s.id ? 'is-active' : ''}
            aria-current={active === s.id ? 'page' : undefined}
            onClick={() => setOpen(false)}
          >
            {s.label}
          </a>
        ))}
        <a className="navbar__cta" href={`mailto:${profile.email}`} onClick={() => setOpen(false)}>
          Get in touch
        </a>
      </nav>

      <button
        className="navbar__toggle"
        aria-expanded={open}
        aria-label={open ? 'Close menu' : 'Open menu'}
        onClick={() => setOpen((v) => !v)}
      >
        <span />
        <span />
        <span />
      </button>
    </header>
  );
}
