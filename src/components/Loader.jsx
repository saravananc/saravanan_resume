import { profile } from '../data/resume.js';

/** Full-screen boot loader shown until the app + 3D scene are ready. */
export default function Loader({ hiding }) {
  return (
    <div className={`loader ${hiding ? 'loader--hide' : ''}`} role="status" aria-live="polite">
      <div className="loader__mark">{profile.initials}</div>
      <div className="loader__bar">
        <span />
      </div>
      <p className="loader__text">Loading portfolio…</p>
    </div>
  );
}
