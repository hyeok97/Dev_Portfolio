import type { ReactNode } from 'react'
import type { PageId } from '../app/navigation'
import './layout.css'

type NavigationItem = { id: PageId; label: string; number: string }
type Props = { page: PageId; navigation: NavigationItem[]; children: ReactNode }

export default function Layout({ page, navigation, children }: Props) {
  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="header-inner">
          <a className="wordmark" href="#/home">
            김재혁 <span>개발자 포트폴리오</span>
          </a>
          <nav className="navigation" aria-label="주요 메뉴">
            {navigation.map((item) => (
              <a
                key={item.id}
                href={`#/${item.id}`}
                aria-current={page === item.id ? 'page' : undefined}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>
      <main id="main-content" className="page-content">
        {children}
      </main>
      <footer className="site-footer">
        <div>
          © 김재혁 <span>C# · .NET 개발자 포트폴리오</span>
        </div>
      </footer>
    </div>
  )
}
