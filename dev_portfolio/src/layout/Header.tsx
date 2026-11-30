type Props = { page: string }

export default function Header({ page }: Props) {
  return (
    <header className="header">
      <div className="header-inner">
        <a className="brand" href="#/home">
          포트폴리오
        </a>
        <nav aria-label="주요 메뉴">
          <a href="#/home" aria-current={page === 'home' ? 'page' : undefined}>
            소개
          </a>
        </nav>
      </div>
    </header>
  )
}
