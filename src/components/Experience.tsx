import { TRACK_RECORD } from '../data/portfolio';

export function Experience() {
  return (
    <section id="experience" className="chapter">
      <div className="chapter-inner chapter-center">
        <div className="track-head">
          <h2 className="track-title">
            Track Record
            <br />
            <span className="track-title-accent">
              &amp; <span className="serif-italic">Roles.</span>
            </span>
          </h2>

          <p className="track-lead">{TRACK_RECORD.lead}</p>
        </div>

        <div className="track-list">
          {TRACK_RECORD.roles.map((item) => (
            <article key={`${item.role}-${item.period}`} className="tactile-card track-row">
              <div className="track-meta">
                <div className={`track-period ${item.current ? 'cyan-tag' : 'tactile-pill'}`}>
                  {item.current && <span className="track-live-dot" aria-hidden="true" />}
                  <span>{item.period}</span>
                </div>
                <div className="track-location">{item.location}</div>
              </div>

              <div className="track-role-col">
                <h3 className="track-role">{item.role}</h3>
                <div className="track-org">{item.org}</div>
                <p className="track-summary">{item.summary}</p>
              </div>

              <ul className="track-bullets">
                {item.highlights.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
