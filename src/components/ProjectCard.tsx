import type { Project } from "../data/projects";

type ProjectCardProps = {
  project: Project;
  featured?: boolean;
};

export default function ProjectCard({
  project,
  featured = false,
}: ProjectCardProps) {
  return (
    <article
      className={`project-card ${featured ? "project-card-featured" : ""}`}
    >
      <div className="project-card-top">
        <span className="project-number">PROJECT / {project.number}</span>
        <span className="eyebrow">{project.category}</span>
      </div>

      <div className="project-info">
        <h3>{project.name}</h3>

        <p className="project-description">{project.description}</p>

        <div className="project-meta">
          <div className="tag-list">
            {project.stack.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>
      </div>

      <a
        className="project-visit-link"
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Visit ${project.name} live website`}
      >
        <span>Explore live project</span>
        <span className="project-visit-arrow">↗</span>
      </a>
    </article>
  );
}
