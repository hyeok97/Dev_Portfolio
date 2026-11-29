import { useEffect, useState } from 'react'
import { navigation, pageFromHash } from './app/navigation'
import Layout from './layout/Layout'
import HomePage from './features/home/HomePage'
import WorkPage from './features/work/WorkPage'
import AboutPage from './features/about/AboutPage'

export default function App() {
  const [page, setPage] = useState(() => pageFromHash(window.location.hash))

  useEffect(() => {
    const updatePage = () => {
      if (window.location.hash && !window.location.hash.startsWith('#/')) return
      setPage(pageFromHash(window.location.hash))
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', updatePage)
    return () => window.removeEventListener('hashchange', updatePage)
  }, [])

  return (
    <Layout page={page} navigation={navigation}>
      {page === 'home' && <HomePage />}
      {page === 'work' && <WorkPage />}
      {page === 'about' && <AboutPage />}
    </Layout>
  )
}
