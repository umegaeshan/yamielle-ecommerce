import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router'

import Header from '../components/common/Header'
import Footer from '../components/common/Footer'

function MainLayout() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="flex min-h-screen flex-col">

      <Header />

      <div className="flex-1">
        <Outlet />
      </div>

      <Footer />

    </div>
  )
}

export default MainLayout