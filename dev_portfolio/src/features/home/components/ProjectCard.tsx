import type { Project } from '../../../data/projects'

type Props = { project: Project }

export default function ProjectCard({ project }: Props) {
  if (!project.featured) return null
  const { image, imageAlt, description } = project.featured

  return (
    <article className="project-card">
      <a
        href="#/work"
        className="project-picture"
        aria-label={`${project.title} 자세히 보기`}
      >
        <img src={image} alt={imageAlt} />
      </a>
      <div className="project-body">
        <p className="project-kind">{project.label}</p>
        <h3>{project.title}</h3>
        <p>{description}</p>
        <p className="project-result">{project.outcome}</p>
        <p className="project-tech">{project.tags}</p>
        <a className="project-link" href="#/work">
          프로젝트 자세히 보기
        </a>
      </div>
    </article>
  )
}
