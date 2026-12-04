import { EDUCATION } from '../data/portfolio';

export function Education() {
  return (
    <section id="education" className="chapter">
      <div className="chapter-inner">
        <div className="chapter-header">
          <h2 className="chapter-title">Education</h2>
          <span className="chapter-index">Academic Background</span>
        </div>

        <div className="edu-stage">
          <ul className="edu-list">
            {EDUCATION.map((edu, idx) => (
              <li key={edu.degree} className="edu-row">
                <span className="edu-period">{edu.period}</span>
                <div className="edu-main">
                  <h3 className="edu-degree">{edu.degree}</h3>
                  <p className="edu-inst">{edu.institution}</p>
                </div>
                <span className="edu-index">0{idx + 1}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="section-foot-note">
          <span>Electronics &amp; Communication Engineering · Kolkata</span>
        </div>
      </div>
    </section>
  );
}
