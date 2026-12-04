import { SKILL_GROUPS } from '../data/portfolio';

export function Skills() {
  return (
    <section id="skills" className="chapter">
      <div className="chapter-inner chapter-center">
        <div className="editorial-head">
          <h2 className="editorial-title">
            <span className="serif-italic">Technical</span> Arsenal.
          </h2>
          <span className="tactile-pill">FULL-STACK · SYSTEMS · EMBEDDED</span>
        </div>

        <div className="skills-grid">
          {SKILL_GROUPS.map((group) => (
            <article key={group.label} className="tactile-card skill-card">
              <h3 className="skill-card-label">{group.label}</h3>
              <div className="chip-row">
                {group.items.map((item) => (
                  <span key={item} className="chip">
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
