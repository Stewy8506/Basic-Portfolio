import { EXPERIENCE } from '../data/portfolio';

export function Experience() {
  return (
    <section id="experience" className="chapter">
      <div className="chapter-inner">
        <div className="chapter-header">
          <h2 className="chapter-title">Experience</h2>
          <span className="chapter-index">
            {EXPERIENCE.period} · {EXPERIENCE.location}
          </span>
        </div>

        <div className="exp-stage">
          <div className="exp-banner">
            <div>
              <h3 className="exp-company">{EXPERIENCE.company}</h3>
              <p className="exp-role">
                {EXPERIENCE.role} — {EXPERIENCE.facility}
              </p>
            </div>
          </div>

          <div className="exp-columns">
            {EXPERIENCE.tracks.map((track, idx) => (
              <article key={track.title} className="exp-col-item">
                <span className="exp-col-num">0{idx + 1}</span>
                <h4 className="exp-track-title">{track.title}</h4>
                <p className="exp-track-desc">{track.summary}</p>
                <div className="mono-tags">
                  {track.stack.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="exp-deliverables">
          <span className="exp-deliv-label">Full-Stack Scope</span>
          <div className="exp-deliv-list">
            {EXPERIENCE.deliverables.map((item) => (
              <span key={item} className="exp-deliv-item">
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
