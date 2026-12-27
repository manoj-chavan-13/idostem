import { useEffect } from 'react'
import { Link, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { Progress } from './Extra'
import Footer from './Footer'
import Intro from './Intro'
import Nav from './components/Nav'
import CareersPage from './pages/CareersPage'
import ContactPage from './pages/ContactPage'
import EventsPage from './pages/EventsPage'
import HomePage from './pages/HomePage'
import NotFoundPage from './pages/NotFoundPage'
import SectionPage, { sectionPageIds } from './pages/SectionPage'

function RouteEffects() {
  const location = useLocation()

  useEffect(() => {
    const hash = decodeURIComponent(location.hash.slice(1))

    if (hash) {
      requestAnimationFrame(() => {
        document.getElementById(hash)?.scrollIntoView()
      })
      return
    }

    window.scrollTo(0, 0)
  }, [location.pathname, location.hash])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('seen')
        })
      },
      { threshold: 0 },
    )

    document.querySelectorAll('.reveal').forEach((element) => {
      observer.observe(element)
    })

    return () => observer.disconnect()
  }, [location.pathname])

  return null
}

function AppRoutes() {
  return (
    <>
      <RouteEffects />
      <Routes>
        <Route path="/" element={<HomePage />} />
        {sectionPageIds.map((id) => (
          <Route key={id} path={`/${id}`} element={<SectionPage id={id} />} />
        ))}
        <Route path="/events" element={<EventsPage />} />
        <Route path="/careers" element={<CareersPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/join" element={<Navigate to="/contact" replace />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  )
}

export default function App() {
  return (
    <div className="font-sans text-ink">
      <Intro />
      <Progress />
      <Nav />
      <main>
        <AppRoutes />
      </main>
      <Footer />
      <div className="m-dock">
        <a href="tel:+919130918799">Call us</a>
        <Link to="/contact">Book a free demo</Link>
      </div>
    </div>
  )
}
