import { useEffect, useRef } from 'react';
import Reveal from '../Reveal.jsx';
import { skills, skillCloud } from '../../data/resume.js';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion.js';

/**
 * Interactive CSS-3D tag sphere. Chips are positioned on a Fibonacci
 * sphere and the whole group rotates via a single transform on the parent,
 * driven by rAF. Using CSS 3D (not a second WebGL context) keeps every
 * label as real, selectable, accessible DOM text while still delivering a
 * genuine 3D rotating cloud. Rotation follows the pointer and pauses on
 * hover; under reduced-motion it renders as a static, readable grid.
 */
function SkillGlobe() {
  const reduced = usePrefersReducedMotion();
  const stageRef = useRef(null);
  const target = useRef({ x: -12, y: 0 });
  const current = useRef({ x: -12, y: 0 });
  const auto = useRef(true);

  const positions = useRef(
    skillCloud.map((_, i) => {
      const n = skillCloud.length;
      const phi = Math.acos(-1 + (2 * i) / n);
      const theta = Math.sqrt(n * Math.PI) * phi;
      const r = 150;
      return {
        x: r * Math.cos(theta) * Math.sin(phi),
        y: r * Math.sin(theta) * Math.sin(phi),
        z: r * Math.cos(phi),
      };
    })
  );

  useEffect(() => {
    if (reduced) return;
    let raf;
    let t = 0;
    const tick = () => {
      t += 1;
      if (auto.current) {
        target.current.y = t * 0.25;
        target.current.x = -12 + Math.sin(t * 0.004) * 10;
      }
      current.current.x += (target.current.x - current.current.x) * 0.06;
      current.current.y += (target.current.y - current.current.y) * 0.06;
      if (stageRef.current) {
        stageRef.current.style.transform = `rotateX(${current.current.x}deg) rotateY(${current.current.y}deg)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduced]);

  const onMove = (e) => {
    if (reduced) return;
    auto.current = false;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    target.current.y = px * 180;
    target.current.x = -py * 180;
  };

  if (reduced) {
    return (
      <div className="globe globe--static" aria-hidden="true">
        {skillCloud.map((s) => (
          <span className="globe__tag" key={s}>
            {s}
          </span>
        ))}
      </div>
    );
  }

  return (
    <div
      className="globe"
      onPointerMove={onMove}
      onPointerLeave={() => (auto.current = true)}
      aria-hidden="true"
    >
      <div className="globe__stage" ref={stageRef}>
        {skillCloud.map((s, i) => {
          const p = positions.current[i];
          return (
            <span
              className="globe__tag"
              key={s}
              style={{ transform: `translate3d(${p.x}px, ${p.y}px, ${p.z}px)` }}
            >
              {s}
            </span>
          );
        })}
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <Reveal as="p" className="section__eyebrow">
        02 — Skills
      </Reveal>
      <Reveal as="h2" className="section__title" id="skills-title" delay={0.05}>
        The stack I build with
      </Reveal>

      <div className="skills__layout">
        <div className="skills__groups">
          {skills.map((group, gi) => (
            <Reveal className="skills__group" key={group.group} delay={0.05 * gi}>
              <h3>{group.group}</h3>
              <ul>
                {group.items.map((item) => (
                  <li className="chip" key={item}>
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <Reveal className="skills__globe-wrap" delay={0.1}>
          <SkillGlobe />
          {/* Accessible, non-visual list backing the decorative globe. */}
          <ul className="sr-only">
            {skillCloud.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
