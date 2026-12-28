import { Outlet } from 'react-router'
import Header from '../components/common/Header'
import Footer from '../components/common/Footer'

function MainLayout() {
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