import { profile, experienceHighlights } from '../../data/profile'
import { projects } from '../../data/projects'
import ProjectCard from './components/ProjectCard'
import './home.css'

export default function HomePage() {
  const featuredProjects = projects.filter((project) => project.featured)

  return (
    <div className="home-page">
      <section className="profile-section" aria-labelledby="profile-title">
        <p className="profile-label">{profile.role}</p>
        <h1 id="profile-title">{profile.name}</h1>
        <p className="profile-description">{profile.description}</p>
        <div className="profile-links">
          <a href="#/work">프로젝트 보기</a>
          <a href="#/about">기술과 경험</a>
        </div>
      </section>

      <section className="overview-section" aria-labelledby="overview-title">
        <div className="section-heading">
          <div>
            <p className="section-label">경력 요약</p>
            <h2 id="overview-title">주요 경험</h2>
          </div>
        </div>
        <div className="overview-grid">
          {experienceHighlights.map((item) => (
            <article key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="project-section" aria-labelledby="projects-title">
        <div className="section-heading">
          <div>
            <p className="section-label">대표 작업</p>
            <h2 id="projects-title">프로젝트</h2>
          </div>
          <a className="section-more" href="#/work">
            전체 프로젝트 보기
          </a>
        </div>
        <div className="project-grid">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>

      <section className="skill-summary">
        <div>
          <p className="section-label">기술</p>
          <h2>사용한 기술</h2>
        </div>
        <p>{profile.skillSummary}</p>
      </section>
    </div>
  )
}
