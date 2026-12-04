import { ACHIEVEMENTS } from '../data/portfolio';

export function Recognition() {
  return (
    <section id="recognition" className="chapter">
      <div className="chapter-inner chapter-center">
        <div className="editorial-head">
          <h2 className="editorial-title">
            <span className="serif-italic">Honors &amp;</span> Achievements.
          </h2>
          <span className="tactile-pill">HACKATHONS · 2025 – 2026</span>
        </div>

        <div className="achievements-grid">
          {ACHIEVEMENTS.map((item) => (
            <article key={item.event} className="tactile-card achievement-card">
              <div className="achievement-top">
                <span className="cyan-tag">{item.title}</span>
                <span className="achievement-scope">{item.scope}</span>
              </div>

              <div className="achievement-body">
                <h3 className="achievement-event">{item.event}</h3>
                <p className="achievement-org">{item.organizer}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
