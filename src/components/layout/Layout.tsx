import { useEffect } from 'react'
import { scrollToTop, startSmoothScroll } from '../../lib/smoothScroll'
import { Outlet, useLocation } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
import MobileBookingBar from './MobileBookingBar'

export default function Layout() {
  const { pathname, hash } = useLocation()
  useEffect(() => { startSmoothScroll() }, [])
  useEffect(() => {
    if (!hash) scrollToTop()
  }, [pathname, hash])
  return (
    <>
      <Header />
      <main id="main" tabIndex={-1} className="focus:outline-none">
        <Outlet />
      </main>
      <Footer />
      <MobileBookingBar />
    </>
  )
}
