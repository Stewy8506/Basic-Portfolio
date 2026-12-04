import { EDUCATION } from '../data/portfolio';

export function Education() {
  return (
    <section id="education" className="chapter">
      <div className="chapter-inner chapter-center">
        <div className="editorial-head">
          <h2 className="editorial-title">
            <span className="serif-italic">Academic</span> Foundation.
          </h2>
          <span className="tactile-pill">KOLKATA · INDIA</span>
        </div>

        <div className="edu-cards">
          {EDUCATION.map((edu, index) => (
            <article
              key={edu.degree}
              className={`tactile-card edu-card ${index === 0 ? 'edu-card-primary' : ''}`}
            >
              <div className="edu-card-top">
                <span className="cyan-tag">{edu.period}</span>
                {edu.detail && <span className="edu-detail">{edu.detail}</span>}
              </div>
              <div className="edu-card-body">
                <h3 className="edu-degree">{edu.degree}</h3>
                <p className="edu-inst">{edu.institution}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
