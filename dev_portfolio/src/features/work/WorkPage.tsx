import { projects } from '../../data/projects'
import ProjectDetails from './components/ProjectDetails'
import './work.css'

export default function WorkPage() {
  return (
    <div className="inner-page">
      <header className="page-intro">
        <p className="section-label">프로젝트</p>
        <h1>프로젝트와 문제 해결</h1>
        <p>담당한 기능과 해결 과정을 정리했습니다.</p>
      </header>
      <div className="work-list">
        {projects.map((project) => (
          <ProjectDetails key={project.id} project={project} />
        ))}
      </div>
      <p className="work-note">
        MAUI 프로젝트의 상품 소싱과 마켓 등록은 샘플 데이터 기반 UI이며 실제
        연동은 개발 중입니다.
      </p>
      <div className="page-next">
        <a href="#/about">기술과 경험 보기</a>
      </div>
    </div>
  )
}
