
import { Outlet } from 'react-router-dom'

import Navbar from '@/components/common/Navbar'
import Footer from '@/components/common/Footer'


function MainLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50">

      {/* Global Navigation */}
      <Navbar />

      {/* Dynamic Page Content */}
      <main className="min-w-0 flex-1">

        <Outlet />

      </main>

      {/* Global Footer */}
      <Footer />

    </div>
  )
}


export default MainLayout
