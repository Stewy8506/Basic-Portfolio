import { EXPERIENCE } from '../data/portfolio';

export function Experience() {
  return (
    <section id="experience" className="chapter">
      <div className="chapter-inner chapter-center">
        <div className="editorial-head">
          <h2 className="editorial-title">
            <span className="serif-italic">Volvo Eicher</span> Commercial Vehicles.
          </h2>
          <div className="editorial-meta-right">
            <span className="tactile-pill">{EXPERIENCE.period.toUpperCase()} · {EXPERIENCE.location.toUpperCase()}</span>
            <p className="editorial-role">
              {EXPERIENCE.role} — {EXPERIENCE.facility}
            </p>
          </div>
        </div>

        <div className="exp-cards">
          {EXPERIENCE.tracks.map((track) => (
            <article key={track.title} className="tactile-card exp-card">
              <div className="exp-card-top">
                <span className="cyan-tag">{track.badge}</span>
              </div>
              <h3 className="exp-card-title">{track.title}</h3>
              <p className="exp-card-summary">{track.summary}</p>
              <ul className="clean-bullets">
                {track.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <div className="chip-row">
                {track.stack.map((tech) => (
                  <span key={tech} className="chip">
                    {tech}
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
