import { useEffect, useState } from 'react'
import Header from './layout/Header'
import Footer from './layout/Footer'
import Sidebar from './layout/Sidebar'
import Home from './features/hero/Home'
import { homeContent } from './data/homeContent'
import './index.css'
import './layout/portfolio-layout.css'

function currentPage() {
  const page = window.location.hash.replace(/^#\/?/, '')
  return page === 'about' ? 'home' : page || 'home'
}

export default function App() {
  const [page, setPage] = useState(currentPage)

  useEffect(() => {
    function handleNavigation() {
      setPage(currentPage())
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', handleNavigation)
    return () => window.removeEventListener('hashchange', handleNavigation)
  }, [])

  return (
    <div className="site">
      <Header page={page} />
      <div className="workspace">
        <div className="profile-intro">
          <Sidebar />
          <div className="profile-summary">
            <p>{homeContent.summary}</p>
          </div>
        </div>
        <main className="main-content">
          <Home />
        </main>
      </div>
      <Footer />
    </div>
  )
}
