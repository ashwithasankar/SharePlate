import { useEffect, useState } from 'react'
import DonorDashboard from './features/donor-dashboard/DonorDashboard.jsx'
import LandingPage from './App.jsx'

const DASHBOARD_PATH = '/donor-dashboard'

function currentRoute() {
  return window.location.pathname === DASHBOARD_PATH ? 'dashboard' : 'landing'
}

export default function AppRouter() {
  const [route, setRoute] = useState(currentRoute)

  useEffect(() => {
    const updateRoute = () => setRoute(currentRoute())
    window.addEventListener('popstate', updateRoute)
    return () => window.removeEventListener('popstate', updateRoute)
  }, [])

  function navigateToDashboard(event) {
    event.preventDefault()
    window.history.pushState({}, '', DASHBOARD_PATH)
    setRoute('dashboard')
    window.scrollTo(0, 0)
  }

  function navigateHome(event) {
    event.preventDefault()
    window.history.pushState({}, '', '/')
    setRoute('landing')
    window.scrollTo(0, 0)
  }

  return route === 'dashboard'
    ? <DonorDashboard onNavigateHome={navigateHome} />
    : <LandingPage onNavigateToDashboard={navigateToDashboard} />
}
