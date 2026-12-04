import { EXPERIENCE } from '../data/portfolio';

export function Experience() {
  return (
    <section id="experience" className="chapter">
      <div className="chapter-inner chapter-center">
        <div className="sec-head">
          <span className="sec-eyebrow">Experience · {EXPERIENCE.period}</span>
          <h2 className="sec-title">{EXPERIENCE.company}</h2>
          <p className="sec-sub">
            {EXPERIENCE.role} · {EXPERIENCE.facility} · {EXPERIENCE.location}
          </p>
        </div>

        <div className="exp-cards">
          {EXPERIENCE.tracks.map((track) => (
            <article key={track.title} className="surface-card exp-card">
              <div className="exp-card-top">
                <span className="accent-pill">{track.badge}</span>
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
