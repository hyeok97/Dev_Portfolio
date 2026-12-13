export default function Header() {
  return (
    <header className="header">
      <div className="header-inner">
        <a className="brand" href="#/home">
          <svg viewBox="0 0 32 32" width="34" aria-hidden="true">
            <rect width="32" height="32" rx="10" fill="currentColor" />
            <path d="m10 11-5 5 5 5m12-10 5 5-5 5M18 8l-4 16" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          포트폴리오
        </a>
        <nav aria-label="목차">
          <a href="#career-section">경력</a>
          <a href="#projects-section">프로젝트</a>
          <a href="#skills-section">기술 스택</a>
          <a href="#history-section">이력</a>
        </nav>
      </div>
    </header>
  )
}
