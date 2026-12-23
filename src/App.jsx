import { useState, useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'

import AnnouncementBar from './components/AnnouncementBar'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

import Home from './pages/Home'
import FindExperts from './pages/FindExperts'
import ExpertProfile from './pages/ExpertProfile'
import FindWork from './pages/FindWork'
import ProjectDetail from './pages/ProjectDetail'
import ServicesPage from './pages/ServicesPage'
import ServiceDetail from './pages/ServiceDetail'
import Pricing from './pages/Pricing'
import HowItWorksPage from './pages/HowItWorksPage'
import About from './pages/About'
import Contact from './pages/Contact'
import Login from './pages/Login'
import Signup from './pages/Signup'
import PostProject from './pages/PostProject'
import NotFound from './pages/NotFound'

// go back to the top whenever the page (route) changes
function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

// cards and buttons get a soft glow that follows the mouse inside them
// (the mouse position is saved in --x and --y, the CSS draws the glow)
function MouseGlow() {
  useEffect(() => {
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    if (!canHover) return

    const onMove = (e) => {
      const el = e.target.closest('.card-link, .reason, .btn-primary')
      if (!el) return
      const rect = el.getBoundingClientRect()
      el.style.setProperty('--x', `${e.clientX - rect.left}px`)
      el.style.setProperty('--y', `${e.clientY - rect.top}px`)
    }

    document.addEventListener('mousemove', onMove)
    return () => document.removeEventListener('mousemove', onMove)
  }, [])

  return null
}

function App() {
  const [showBanner, setShowBanner] = useState(true)

  return (
    <>
      <ScrollToTop />
      <MouseGlow />
      {showBanner && <AnnouncementBar onClose={() => setShowBanner(false)} />}
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/experts" element={<FindExperts />} />
          <Route path="/experts/:id" element={<ExpertProfile />} />
          <Route path="/work" element={<FindWork />} />
          <Route path="/work/:id" element={<ProjectDetail />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/services/:slug" element={<ServiceDetail />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/how-it-works" element={<HowItWorksPage />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/post-project" element={<PostProject />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}

export default App
