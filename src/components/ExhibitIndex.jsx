import { exhibits } from '../lib/exhibits.js';
import { useStore } from '../store/useStore.js';

/**
 * The exhibit index — the archive's navigation. A slim vertical catalogue of
 * roman-numbered exhibits; the active one (set by the CameraDirector) is
 * illuminated. Selecting one scrolls the page, which in turn flies the camera.
 */
export default function ExhibitIndex() {
  const active = useStore((s) => s.activeExhibit);

  const go = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <nav className="index" aria-label="Exhibit index">
      <span className="index__spine" aria-hidden="true" />
      <ul>
        {exhibits.map((e, i) => (
          <li key={e.id}>
            <button
              type="button"
              data-cursor
              className={i === active ? 'is-active' : ''}
              aria-current={i === active ? 'true' : undefined}
              onClick={() => go(e.id)}
            >
              <span className="index__num">{e.numeral}</span>
              <span className="index__label">{e.kicker}</span>
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
