import { SKILL_GROUPS } from '../data/portfolio';

export function Skills() {
  return (
    <section id="skills" className="chapter">
      <div className="chapter-inner chapter-center">
        <div className="sec-head">
          <span className="sec-eyebrow">Technical Stack</span>
          <h2 className="sec-title">Tools &amp; Technologies</h2>
        </div>

        <div className="skills-grid">
          {SKILL_GROUPS.map((group) => (
            <article key={group.label} className="surface-card skill-card">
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
