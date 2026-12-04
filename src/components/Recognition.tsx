import { ACHIEVEMENTS, LEADERSHIP } from '../data/portfolio';

export function Recognition() {
  return (
    <section id="recognition" className="chapter">
      <div className="chapter-inner chapter-center">
        <div className="editorial-head">
          <h2 className="editorial-title">
            <span className="serif-italic">Honors &amp;</span> Leadership.
          </h2>
          <span className="tactile-pill">2024 – PRESENT</span>
        </div>

        <div className="grid-12 honors-grid">
          <div className="honors-left">
            <div className="tactile-card surface-list">
              {ACHIEVEMENTS.map((item) => (
                <div key={item.event} className="honor-row">
                  <div>
                    <div className="honor-event">{item.event}</div>
                    <div className="honor-org">{item.organizer}</div>
                  </div>
                  <span className="cyan-tag">{item.title}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="honors-right">
            <article className="tactile-card lead-card">
              <span className="cyan-tag">{LEADERSHIP.period}</span>
              <h3 className="lead-org">{LEADERSHIP.organization}</h3>
              <p className="lead-role">{LEADERSHIP.role}</p>
              <p className="lead-summary">{LEADERSHIP.summary}</p>

              <div className="lead-history">
                {LEADERSHIP.history.map((prev) => (
                  <div key={prev.role} className="lead-history-row">
                    <span>{prev.role}</span>
                    <span className="lead-history-period">{prev.period}</span>
                  </div>
                ))}
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
