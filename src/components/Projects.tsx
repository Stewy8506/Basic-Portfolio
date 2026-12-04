import { useState } from 'react';
import { PROJECTS, type ProjectCategory } from '../data/portfolio';

const CATEGORIES: ProjectCategory[] = ['All', 'Systems', 'Full-Stack & AI', 'Embedded & Mobile'];

export function Projects() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [openId, setOpenId] = useState<string | null>('reposcape');

  const filtered =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  const toggleProject = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="work" className="chapter">
      <div className="chapter-inner chapter-center">
        <div className="work-header">
          <div className="sec-head" style={{ marginBottom: 0 }}>
            <span className="sec-eyebrow">Selected Work</span>
            <h2 className="sec-title">Projects</h2>
          </div>

          <div className="filter-tabs" role="group" aria-label="Filter projects by domain">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                className="filter-tab"
                aria-pressed={activeCategory === category}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="work-list">
          {filtered.map((project) => {
            const isOpen = openId === project.id;
            return (
              <article key={project.id} className="surface-card work-item" data-open={isOpen}>
                <button
                  type="button"
                  className="work-trigger"
                  aria-expanded={isOpen}
                  onClick={() => toggleProject(project.id)}
                >
                  <div className="work-name-col">
                    <span className="work-name">{project.name}</span>
                    <span className="work-sub">{project.subtitle}</span>
                  </div>

                  <span className="work-domain">{project.category}</span>

                  <span className="accent-pill">{project.metric}</span>

                  <span className="work-plus" aria-hidden="true">
                    +
                  </span>
                </button>

                <div className="work-expand">
                  <div className="work-expand-inner">
                    <div className="work-expand-body">
                      <div>
                        <p className="work-summary">{project.summary}</p>
                        <div className="chip-row">
                          {project.stack.map((tech) => (
                            <span key={tech} className="chip">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      <ul className="clean-bullets">
                        {project.highlights.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
