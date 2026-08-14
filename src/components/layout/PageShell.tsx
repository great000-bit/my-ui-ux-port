import { Outlet, useLocation } from 'react-router-dom'
import { Footer } from './Footer'
import { SiteHeader } from './SiteHeader'
import { useEffect } from 'react'

export function PageShell() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }) }, [pathname])
  return <><a className="skip-link" href="#main">Skip to content</a><SiteHeader /><main id="main"><Outlet /></main><Footer /></>
}
