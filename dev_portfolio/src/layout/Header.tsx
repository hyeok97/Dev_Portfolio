type Props = { page?: string }

export default function Header({ page }: Props) {
  return (
    <header className="header">
      <div className="header-inner">
        <a
          className="brand"
          href="#/home"
          aria-current={page === 'home' ? 'page' : undefined}
        >
          포트폴리오
        </a>
      </div>
    </header>
  )
}
