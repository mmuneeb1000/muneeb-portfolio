import type { Project } from '../data/projects'

type ProjectCardProps = { project: Project; featured?: boolean }

export default function ProjectCard({ project, featured = false }: ProjectCardProps) {
  return (
    <article className={`project-card ${featured ? 'project-card-featured' : ''}`}>
      <a className={`project-image project-image-${project.tone}`} href={project.url} target="_blank" rel="noreferrer" aria-label={`Visit ${project.name}`}>
        {project.image && <img src={project.image} alt={`${project.name} project preview`} loading="lazy" />}
        <span className="project-image-index">PROJECT / {project.number}</span>
        <span className="project-image-link">View live ↗</span>
      </a>
      <div className="project-info">
        <div>
          <p className="eyebrow">{project.category}</p>
          <h3>{project.name}</h3>
          <p className="project-description">{project.description}</p>
        </div>
        <div className="project-meta">
          <div className="tag-list">
            {project.stack.map((item) => <span key={item}>{item}</span>)}
          </div>
          <a className="text-link" href={project.url} target="_blank" rel="noreferrer">Visit project <span>↗</span></a>
        </div>
      </div>
    </article>
  )
}
