import { EDUCATION } from '../data/portfolio';

export function Education() {
  return (
    <section id="education" className="chapter">
      <div className="chapter-inner chapter-center">
        <div className="sec-head">
          <span className="sec-eyebrow">Academic Background</span>
          <h2 className="sec-title">Education</h2>
        </div>

        <div className="edu-cards">
          {EDUCATION.map((edu, index) => (
            <article
              key={edu.degree}
              className={`surface-card edu-card ${index === 0 ? 'edu-card-primary' : ''}`}
            >
              <div className="edu-card-top">
                <span className="accent-pill">{edu.period}</span>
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
