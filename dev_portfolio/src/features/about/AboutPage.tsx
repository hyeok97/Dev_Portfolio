import { previousProjects, skillGroups } from '../../data/profile'
import './about.css'

export default function AboutPage() {
  return (
    <div className="inner-page about-page">
      <header className="page-intro">
        <p className="section-label">기술과 경험</p>
        <h1>기술과 개발 경험</h1>
        <p>사용한 기술과 이전 프로젝트 경험을 정리했습니다.</p>
      </header>
      <section className="about-section">
        <h2>사용한 기술</h2>
        <div className="detail-list">
          {skillGroups.map((item) => (
            <div key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.detail}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="about-section">
        <h2>개발 방식</h2>
        <div className="about-copy">
          <p>
            고객 문의와 업무 흐름을 바탕으로 문제를 확인하고, 요청·응답과 실행
            환경을 분석해 원인을 찾습니다. 구현 후에는 직접 동작을 확인하고
            필요한 부분을 수정합니다.
          </p>
          <p>
            Codex와 Antigravity를 개발에 활용하며, AI가 제안한 내용은 직접
            실행하고 검증합니다. GitHub Copilot을 사용한 경험도 있습니다.
          </p>
        </div>
      </section>
      <section className="about-section">
        <div>
          <h2>이전 Unity 프로젝트</h2>
          <p className="section-description">
            과거 프로젝트 경험입니다. 필요할 때 다시 학습해 적용할 수 있습니다.
          </p>
        </div>
        <div className="detail-list">
          {previousProjects.map((item) => (
            <div key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.detail}</p>
            </div>
          ))}
        </div>
      </section>
      <div className="page-next">
        <a href="#/work">프로젝트 보기</a>
      </div>
    </div>
  )
}
