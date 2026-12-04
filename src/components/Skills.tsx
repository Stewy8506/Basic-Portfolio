import { SKILL_GROUPS } from '../data/portfolio';

export function Skills() {
  return (
    <section id="skills" className="chapter">
      <div className="chapter-inner">
        <div className="chapter-header">
          <h2 className="chapter-title">Technical Stack</h2>
          <span className="chapter-index">6 Core Domains</span>
        </div>

        <div className="skills-matrix">
          {SKILL_GROUPS.map((group) => (
            <div key={group.label} className="skill-block">
              <h3 className="skill-block-label">{group.label}</h3>
              <p className="skill-block-items">{group.items.join(', ')}</p>
            </div>
          ))}
        </div>

        <div className="section-foot-note">
          <span>Languages, Frameworks, Systems Tooling &amp; Embedded Firmware</span>
        </div>
      </div>
    </section>
  );
}
