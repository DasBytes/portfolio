import React, {useContext, useState} from "react";
import "./StartupProjects.scss";
import {bigProjects} from "../../portfolio";
import StyleContext from "../../contexts/StyleContext";

const GithubIcon = () => (
  <svg
    width="15"
    height="15"
    viewBox="0 0 24 24"
    fill="currentColor"
    style={{flexShrink: 0}}
  >
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
  </svg>
);

const ExternalLinkIcon = () => (
  <svg
    width="13"
    height="13"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{flexShrink: 0}}
  >
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" y1="14" x2="21" y2="3" />
  </svg>
);

const CATEGORIES = ["All", "Full-Stack Web", "Mobile Apps", "AI & IoT"];

export default function StartupProject() {
  const {isDark} = useContext(StyleContext);
  const [activeCategory, setActiveCategory] = useState("All");

  if (!bigProjects.display) {
    return null;
  }

  const filteredProjects =
    activeCategory === "All"
      ? bigProjects.projects
      : bigProjects.projects.filter(p => p.category === activeCategory);

  return (
    <section className="main" id="projects">
      <div className="projects-header-row">
        <div>
          <h1 className="skills-heading">{bigProjects.title}</h1>
          <p
            className={
              isDark
                ? "dark-mode project-subtitle"
                : "subTitle project-subtitle"
            }
          >
            {bigProjects.subtitle}
          </p>
        </div>

        <div className="project-filter-tabs" role="tablist">
          {CATEGORIES.map(category => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`filter-tab-btn ${
                activeCategory === category ? "active" : ""
              } ${isDark ? "dark" : ""}`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="projects-container">
        {filteredProjects.map((project, i) => {
          const githubLink = project.footerLink?.[0]?.url;
          const liveLink = project.footerLink?.[1]?.url;

          return (
            <div
              key={project.projectName + i}
              className={
                isDark
                  ? "dark-mode project-card project-card-dark"
                  : "project-card project-card-light"
              }
            >
              {project.image && (
                <div className="project-image">
                  <img
                    src={project.image}
                    alt={project.projectName}
                    className="card-image"
                  />
                  {project.category && (
                    <span className="project-category-badge">
                      {project.category}
                    </span>
                  )}
                </div>
              )}

              <div className="project-detail">
                <h3 className={isDark ? "dark-mode card-title" : "card-title"}>
                  {project.projectName}
                </h3>

                <p
                  className={
                    isDark ? "dark-mode card-subtitle" : "card-subtitle"
                  }
                >
                  {project.projectDesc}
                </p>

                {project.techStack && project.techStack.length > 0 && (
                  <div className="project-tech-pills">
                    {project.techStack.map((tech, idx) => (
                      <span key={idx} className="project-tech-pill">
                        {tech}
                      </span>
                    ))}
                  </div>
                )}

                <div className="project-card-footer">
                  {githubLink && (
                    <a
                      href={githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={
                        isDark
                          ? "project-tag project-tag-code dark-mode"
                          : "project-tag project-tag-code"
                      }
                    >
                      <GithubIcon />
                      <span>View Code</span>
                    </a>
                  )}

                  {liveLink && (
                    <a
                      href={liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={
                        isDark
                          ? "project-tag project-tag-live dark-mode"
                          : "project-tag project-tag-live"
                      }
                    >
                      <ExternalLinkIcon />
                      <span>Live Demo</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
