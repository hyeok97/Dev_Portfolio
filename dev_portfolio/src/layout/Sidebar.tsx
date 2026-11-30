import { portfolio } from '../data/portfolio'
import profileImage from '../assets/profile-illustration.png'

export default function Sidebar() {
  return (
    <aside className="sidebar" aria-label="프로필">
      <div className="profile-heading">
        <img
          className="profile-avatar"
          src={profileImage}
          alt={`${portfolio.name || '개발자'}의 일러스트 프로필`}
        />
        <div className="profile-details">
          <h1>{portfolio.name || '이름'}</h1>
          <p className="profile-role">C# · .NET 개발자 · 3년 10개월</p>
          <div className="profile-contact">
            {portfolio.email && (
              <a href={`mailto:${portfolio.email}`}>{portfolio.email}</a>
            )}
            {portfolio.github ? (
              <a href={portfolio.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
            ) : (
              <span>GitHub</span>
            )}
          </div>
        </div>
      </div>
      <div className="sidebar-line" />
      <ul className="profile-tags" aria-label="프로필 요약">
        {portfolio.profileTags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>
    </aside>
  )
}
