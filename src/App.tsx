import { HashRouter, Route, Routes } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import { BookingProvider } from './hooks/useBooking'
import Layout from './components/layout/Layout'
import Home from './pages/Home'
import About from './pages/About'
import Treatments from './pages/Treatments'
import TreatmentDetails from './pages/TreatmentDetails'
import Specialists from './pages/Specialists'
import PatientExperience from './pages/PatientExperience'
import Gallery from './pages/Gallery'
import Technology from './pages/Technology'
import International from './pages/International'
import Contact from './pages/Contact'
import Book from './pages/Book'
import Legal from './pages/Legal'
import NotFound from './pages/NotFound'

/**
 * HashRouter keeps every route working on static preview hosting with no server
 * rewrites. Switch to BrowserRouter for production hosting with SPA fallback.
 */
export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <HashRouter>
        <BookingProvider>
          <Routes>
            <Route element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="about" element={<About />} />
              <Route path="treatments" element={<Treatments />} />
              <Route path="treatments/:slug" element={<TreatmentDetails />} />
              <Route path="specialists" element={<Specialists />} />
              <Route path="patient-experience" element={<PatientExperience />} />
              <Route path="gallery" element={<Gallery />} />
              <Route path="technology" element={<Technology />} />
              <Route path="international-patients" element={<International />} />
              <Route path="contact" element={<Contact />} />
              <Route path="book" element={<Book />} />
              <Route path="privacy" element={<Legal kind="privacy" />} />
              <Route path="terms" element={<Legal kind="terms" />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </BookingProvider>
      </HashRouter>
    </MotionConfig>
  )
}
