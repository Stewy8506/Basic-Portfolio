import { ACHIEVEMENTS, LEADERSHIP } from '../data/portfolio';

export function Recognition() {
  return (
    <section id="recognition" className="chapter">
      <div className="chapter-inner">
        <div className="chapter-header">
          <h2 className="chapter-title">Honors &amp; Leadership</h2>
          <span className="chapter-index">2024–2026</span>
        </div>

        <div className="grid-12 honors-stage">
          <div className="honors-col">
            <h3 className="sub-heading">Hackathons</h3>
            <ul className="editorial-list">
              {ACHIEVEMENTS.map((item) => (
                <li key={item.event} className="editorial-row">
                  <div>
                    <div className="editorial-title">{item.event}</div>
                    <div className="editorial-sub">{item.organizer}</div>
                  </div>
                  <span className="editorial-badge">{item.title}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="leadership-col">
            <h3 className="sub-heading">Leadership</h3>
            <article className="leadership-panel">
              <div className="leadership-period">{LEADERSHIP.period}</div>
              <h4 className="leadership-org">{LEADERSHIP.organization}</h4>
              <p className="leadership-role">{LEADERSHIP.role}</p>
              <p className="leadership-summary">{LEADERSHIP.summary}</p>
              <p className="leadership-history">{LEADERSHIP.history}</p>
            </article>
          </div>
        </div>

        <div className="section-foot-note">
          <span>National &amp; state-level hardware and software competitions</span>
        </div>
      </div>
    </section>
  );
}
