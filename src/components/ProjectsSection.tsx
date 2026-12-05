import { useEffect, useState } from 'react';
import { ArrowUpRight, ExternalLink, Github, X } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/portfolio';

const CATEGORIES = ['All', 'AI / ML & Vision', 'Full-Stack Web', 'Python Systems'] as const;
type FilterCategory = (typeof CATEGORIES)[number];

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<FilterCategory>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedCategory);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = activeProject ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [activeProject]);

  return (
    <section id="project" className="ref-projects" aria-labelledby="projects-heading">
      <div className="ref-projects-inner">
        <div className="ref-projects-header">
          <h2 id="projects-heading" className="ref-projects-title metallic-text">
            SELECTED <em>work</em>
          </h2>

          <div className="ref-projects-intro">
            <p>
              Real-world software built across Vision AI, Retrieval-Augmented Generation, browser
              Computer Vision, and full-stack web applications.
            </p>
            <a href="#credentials" className="ref-pill-accent">
              Credentials
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="ref-filter-row" role="tablist" aria-label="Filter projects by category">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={selectedCategory === category}
              className={`ref-filter-pill ${selectedCategory === category ? 'is-active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="ref-project-list">
          {filteredProjects.map((project, idx) => {
            const isReversed = idx % 2 === 1;
            const isMobileShowcase = project.id === 'fitgame-pro' || project.id === 'gesturefx-live';
            return (
              <article
                key={project.id}
                className={`ref-project-row ${isReversed ? 'is-reversed' : ''}`}
              >
                <div className="ref-project-media">
                  <div className="ref-studio-stage">
                    <div className="ref-studio-spotlight" aria-hidden="true" />
                    <div
                      className={`ref-device-shell ${isMobileShowcase ? 'ref-device-shell--phone' : 'ref-device-shell--laptop'}`}
                    >
                      <div className="ref-device-topbar">
                        <div className="mockup-dots" aria-hidden="true">
                          <span />
                          <span />
                          <span />
                        </div>
                        <span>{project.date}</span>
                      </div>

                      <div className="ref-device-screen">
                        <span className="mockup-badge">{project.category}</span>
                        <div className="mockup-headline">{project.fullTitle}</div>
                        <div className="mockup-metrics">
                          {project.mockupChips.map((chip) => (
                            <span key={chip} className="mockup-chip">
                              {chip}
                            </span>
                          ))}
                        </div>
                        <div className="ref-device-bars" aria-hidden="true">
                          <span style={{ width: '82%' }} />
                          <span style={{ width: '58%' }} />
                        </div>
                      </div>

                      <div className="ref-device-foot">
                        <span>{project.technologies.slice(0, 4).join(' · ')}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="ref-project-info">
                  <span className="ref-project-num">{project.index}</span>

                  <h3 className="ref-project-heading">
                    {project.titlePrefix} <em>{project.titleAccent}</em>
                    <br />
                    {project.titleSuffix}
                  </h3>

                  <p className="ref-project-desc">{project.summary}</p>
                  <p className="ref-project-contrib">
                    <strong style={{ color: '#d1d5dc', fontWeight: 500 }}>Contribution:</strong>{' '}
                    {project.contribution}
                  </p>

                  <div className="ref-project-btns">
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ref-pill-accent"
                      >
                        Live Demo
                        <ArrowUpRight size={15} aria-hidden="true" />
                      </a>
                    ) : project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ref-pill-accent"
                      >
                        GitHub
                        <ArrowUpRight size={15} aria-hidden="true" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        className="ref-pill-accent"
                        onClick={() => setActiveProject(project)}
                      >
                        Case Details
                        <ArrowUpRight size={15} aria-hidden="true" />
                      </button>
                    )}

                    {project.liveUrl && project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ref-pill-outline"
                      >
                        <Github size={15} aria-hidden="true" />
                        GitHub
                      </a>
                    )}

                    {project.postUrl && (
                      <a
                        href={project.postUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ref-pill-outline"
                      >
                        <ExternalLink size={14} aria-hidden="true" />
                        Showcase
                      </a>
                    )}

                    {(project.liveUrl || project.githubUrl) && (
                      <button
                        type="button"
                        className="ref-pill-outline"
                        onClick={() => setActiveProject(project)}
                      >
                        Details
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {activeProject && (
        <div
          className="ref-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveProject(null);
          }}
        >
          <div className="ref-modal-panel">
            <div className="ref-modal-head">
              <div>
                <span className="ref-eyebrow" style={{ marginBottom: '8px' }}>
                  {activeProject.index} · {activeProject.category} · {activeProject.date}
                </span>
                <h3
                  id="modal-project-title"
                  style={{ margin: 0, fontSize: '1.5rem', fontWeight: 800, lineHeight: 1.2 }}
                >
                  {activeProject.fullTitle}
                </h3>
                <p style={{ margin: '6px 0 0', fontSize: '13px', color: 'var(--accent)' }}>
                  {activeProject.context}
                </p>
              </div>

              <button
                type="button"
                className="ref-circle-btn"
                aria-label="Close details"
                onClick={() => setActiveProject(null)}
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <p style={{ margin: '0 0 18px', color: 'var(--text-gray-300)', lineHeight: 1.65 }}>
              {activeProject.summary}
            </p>

            <span className="ref-eyebrow" style={{ marginBottom: '10px' }}>
              VERIFIED HIGHLIGHTS
            </span>
            <ul
              style={{
                margin: '0 0 18px',
                paddingLeft: '18px',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
                color: 'var(--text-gray-300)',
                fontSize: '14px',
              }}
            >
              {activeProject.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>

            <span className="ref-eyebrow" style={{ marginBottom: '10px' }}>
              TECH STACK
            </span>
            <div className="mockup-metrics" style={{ marginBottom: '22px' }}>
              {activeProject.technologies.map((tech) => (
                <span key={tech} className="mockup-chip">
                  {tech}
                </span>
              ))}
            </div>

            <div className="ref-project-btns">
              {activeProject.githubUrl && (
                <a
                  href={activeProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ref-pill-accent"
                >
                  <Github size={15} aria-hidden="true" />
                  GitHub
                </a>
              )}
              {activeProject.liveUrl && (
                <a
                  href={activeProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ref-pill-outline"
                >
                  <ExternalLink size={15} aria-hidden="true" />
                  Live Demo
                </a>
              )}
              {activeProject.postUrl && (
                <a
                  href={activeProject.postUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ref-pill-outline"
                >
                  <ExternalLink size={15} aria-hidden="true" />
                  LinkedIn Showcase
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
