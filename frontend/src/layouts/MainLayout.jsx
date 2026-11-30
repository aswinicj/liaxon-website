import { Outlet, useLocation } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import ScrollManager from '../components/ScrollManager.jsx'
import ScrollProgress from '../components/ScrollProgress.jsx'

export default function MainLayout() {
  const { pathname } = useLocation()
  return (
    <>
      <ScrollManager /><ScrollProgress /><Navbar />
      <main key={pathname} className="page"><Outlet /></main>
      <Footer />
    </>
  )
}
