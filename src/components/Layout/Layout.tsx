import { Outlet, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Footer from './Footer'
import GridOverlay from './GridOverlay'
import CustomCursor from './CustomCursor'

export default function Layout() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])

  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'var(--color-bg)' }}>
      <CustomCursor />
      <GridOverlay />
      <main className="flex-1">
        <Outlet />
      </main>
      {pathname === '/' && <Footer />}
    </div>
  )
}
