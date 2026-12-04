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
      <div className="chapter-inner">
        <div className="work-top">
          <div>
            <h2 className="chapter-title">Selected Work</h2>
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

        <div className="index-list">
          {filtered.map((project) => {
            const isOpen = openId === project.id;
            return (
              <article key={project.id} className="index-item" data-open={isOpen}>
                <button
                  type="button"
                  className="index-trigger"
                  aria-expanded={isOpen}
                  onClick={() => toggleProject(project.id)}
                >
                  <div className="index-name-col">
                    <span className="index-name">{project.name}</span>
                    <span className="index-sub">{project.subtitle}</span>
                  </div>

                  <span className="index-domain">{project.category}</span>

                  <span className="index-metric">{project.metric}</span>

                  <span className="index-plus" aria-hidden="true">
                    +
                  </span>
                </button>

                <div className="index-expand">
                  <div className="index-expand-inner">
                    <div className="index-expand-body">
                      <div>
                        <p className="index-summary">{project.summary}</p>
                        <div className="mono-tags">
                          {project.stack.map((tech) => (
                            <span key={tech}>{tech}</span>
                          ))}
                        </div>
                      </div>

                      <ul className="index-bullets">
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
