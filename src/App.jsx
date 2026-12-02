import { Suspense, lazy, useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import ScrollProgress from './components/ScrollProgress.jsx'

const Home = lazy(() => import('./pages/Home.jsx'))
const About = lazy(() => import('./pages/About.jsx'))
const Architecture = lazy(() => import('./pages/Architecture.jsx'))
const FloorPlans = lazy(() => import('./pages/FloorPlans.jsx'))
const Gallery = lazy(() => import('./pages/Gallery.jsx'))
const Amenities = lazy(() => import('./pages/Amenities.jsx'))
const Location = lazy(() => import('./pages/Location.jsx'))
const Contact = lazy(() => import('./pages/Contact.jsx'))

export default function App() {
  const location = useLocation()
  useEffect(() => { window.scrollTo({ top: 0 }) }, [location.pathname])
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main className="min-h-screen">
        <Suspense fallback={<div className="h-screen bg-ivory" />}>
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/architecture" element={<Architecture />} />
              <Route path="/floor-plans" element={<FloorPlans />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/amenities" element={<Amenities />} />
              <Route path="/location" element={<Location />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<Home />} />
            </Routes>
          </AnimatePresence>
        </Suspense>
      </main>
      <Footer />
    </>
  )
}
