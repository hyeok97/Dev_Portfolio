import Robot from './layout/Robot'
import Header from './layout/Header'
import Footer from './layout/Footer'
import Sidebar from './layout/Sidebar'
import Home from './features/hero/Home'
import { homeContent } from './data/homeContent'
import './index.css'
import './layout/portfolio-layout.css'

export default function App() {
  return (
    <div className="site" id="/home">
      <Header />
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
      <Robot />
    </div>
  )
}
