import type { Project } from '../../../data/projects'

type Props = { project: Project }

export default function ProjectDetails({ project }: Props) {
  return (
    <article className="work-item" id={`project-${project.id}`}>
      <div className="work-title">
        <p className="work-label">{project.label}</p>
        <h2>{project.title}</h2>
        <p>{project.summary}</p>
        <span className="work-tags">{project.tags}</span>
      </div>
      <div className="work-description">
        <div>
          <h3>배경</h3>
          <p>{project.problem}</p>
        </div>
        <div>
          <h3>구현</h3>
          <p>{project.action}</p>
        </div>
        <div>
          <h3>결과</h3>
          <p>{project.outcome}</p>
        </div>
      </div>
    </article>
  )
}
