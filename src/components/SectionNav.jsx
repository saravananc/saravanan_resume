import { sections } from '../data/resume.js';
import { useStore } from '../store/useStore.js';

/** Vertical dot navigation (desktop) — a spatial map of the experience. */
export default function SectionNav() {
  const active = useStore((s) => s.activeSection);

  return (
    <nav className="dotnav" aria-label="Section navigation">
      <ul>
        {sections.map((s) => (
          <li key={s.id}>
            <a
              href={`#${s.id}`}
              className={active === s.id ? 'is-active' : ''}
              aria-current={active === s.id ? 'true' : undefined}
            >
              <span className="dotnav__dot" />
              <span className="dotnav__label">{s.label}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
