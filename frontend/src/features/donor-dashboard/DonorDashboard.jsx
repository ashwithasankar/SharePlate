import { useEffect, useState } from 'react'
import './donor-dashboard.css'
import { initialDonations, ngoRequests as sampleRequests } from './data/dashboardData.js'
import ActiveDonationsTable from './components/ActiveDonationsTable.jsx'
import DashboardIcon from './components/DashboardIcon.jsx'
import { DonorMobileHeader } from './components/DonorSidebar.jsx'
import DonorSidebar from './components/DonorSidebar.jsx'
import DonorStats from './components/DonorStats.jsx'
import DonorTopbar from './components/DonorTopbar.jsx'
import { DonationFormDialog, QrVerificationDialog, SettingsDialog } from './components/DashboardDialogs.jsx'
import NgoRequests from './components/NgoRequests.jsx'
import PickupTrackingView from './components/PickupTrackingView.jsx'
import RecentActivity from './components/RecentActivity.jsx'
import WeeklyImpactChart from './components/WeeklyImpactChart.jsx'

export default function DonorDashboard({ onNavigateHome }) {
  const [donations, setDonations] = useState(() => initialDonations.map((donation) => ({ ...donation })))
  const [requests, setRequests] = useState(() => sampleRequests.map((request) => ({ ...request })))
  const [activeSection, setActiveSection] = useState(() => window.location.hash.slice(1) || 'overview')
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [currentView, setCurrentView] = useState('overview')
  const [selectedDonation, setSelectedDonation] = useState(null)
  const [dialog, setDialog] = useState(null)

  useEffect(() => {
    const updateSection = () => setActiveSection(window.location.hash.slice(1) || 'overview')
    window.addEventListener('hashchange', updateSection)
    return () => window.removeEventListener('hashchange', updateSection)
  }, [])

  useEffect(() => {
    if (!dialog) return undefined
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setDialog(null)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [dialog])

  function openTracking(donation) {
    const trackedDonation = donation ?? donations.find((item) => item.status === 'En Route') ?? donations[0]
    setSelectedDonation(trackedDonation)
    setCurrentView('tracking')
    setActiveSection('pickup-tracking')
    setIsMobileMenuOpen(false)
    window.scrollTo(0, 0)
  }

  function runNavigationAction(action) {
    setDialog(null)
    if (action === 'create') setDialog({ type: 'donation', donation: null })
    if (action === 'tracking') openTracking()
    if (action === 'settings') setDialog({ type: 'settings' })
  }

  function handleDonationAction(donation) {
    if (donation.action === 'Track') openTracking(donation)
    if (donation.action === 'Review') {
      setActiveSection('ngo-requests')
      window.location.hash = 'ngo-requests'
    }
    if (donation.action === 'QR Code') setDialog({ type: 'qr', donation })
    if (donation.action === 'Edit') setDialog({ type: 'donation', donation })
  }

  function saveDonation(donation) {
    if (donation.id) {
      setDonations((current) => current.map((item) => item.id === donation.id ? donation : item))
    } else {
      setDonations((current) => [...current, { ...donation, id: `demo-${Date.now()}` }])
    }
    setDialog(null)
  }

  function decideRequest(requestId, decision) {
    setRequests((current) => current.map((request) => request.id === requestId ? { ...request, status: decision } : request))
  }

  function returnToOverview() {
    setCurrentView('overview')
    setActiveSection('overview')
    window.location.hash = 'overview'
    window.scrollTo(0, 0)
  }

  const pendingRequestCount = requests.filter((request) => !request.status).length

  return <div className="donor-dashboard">
    <DonorSidebar activeSection={activeSection} onAction={runNavigationAction} onNavigateHome={onNavigateHome} requestCount={pendingRequestCount} />
    <DonorMobileHeader isOpen={isMobileMenuOpen} onToggle={() => setIsMobileMenuOpen((open) => !open)} activeSection={activeSection} onAction={runNavigationAction} onClose={() => setIsMobileMenuOpen(false)} onNavigateHome={onNavigateHome} requestCount={pendingRequestCount} />
    <div className="donor-dashboard-main">
      <DonorTopbar onCreateDonation={() => setDialog({ type: 'donation', donation: null })} />
      {currentView === 'tracking'
        ? <PickupTrackingView donation={selectedDonation ?? donations[0]} onBack={returnToOverview} onOpenQr={(donation) => setDialog({ type: 'qr', donation })} />
        : <main className="donor-dashboard-content" id="overview">
          <DonorStats donationCount={donations.length} />
          <div className="dashboard-content-grid">
            <div className="dashboard-primary-column"><ActiveDonationsTable donations={donations} onAction={handleDonationAction} /><WeeklyImpactChart /></div>
            <div className="dashboard-secondary-column"><NgoRequests requests={requests} onDecision={decideRequest} /><RecentActivity /></div>
          </div>
          <footer className="dashboard-disclaimer"><DashboardIcon name="info" /><span>Dashboard preview · All figures and actions are sample data stored locally in this page.</span></footer>
        </main>}
    </div>
    {dialog?.type === 'donation' && <DonationFormDialog donation={dialog.donation} onSave={saveDonation} onClose={() => setDialog(null)} />}
    {dialog?.type === 'qr' && <QrVerificationDialog donation={dialog.donation} onClose={() => setDialog(null)} />}
    {dialog?.type === 'settings' && <SettingsDialog onClose={() => setDialog(null)} />}
  </div>
}
