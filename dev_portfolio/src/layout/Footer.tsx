import { portfolio } from '../data/portfolio'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-identity">
        <strong>{portfolio.name || '포트폴리오'}</strong>
        <span>C# · .NET 개발자</span>
      </div>
      <div className="footer-links">
        {portfolio.email && <a href={`mailto:${portfolio.email}`}>이메일</a>}
        {portfolio.github && (
          <a href={portfolio.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
        )}
        <a href="#/home">홈으로</a>
      </div>
    </footer>
  )
}
