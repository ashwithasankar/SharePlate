import { useEffect, useState } from 'react'
import { recentActivity } from '../data/dashboardData.js'
import DashboardIcon from './DashboardIcon.jsx'

function ProfileAvatar({ compact = false }) {
  const [hasImageError, setHasImageError] = useState(false)
  const className = `profile-avatar${compact ? ' profile-avatar-compact' : ''}`

  return hasImageError
    ? <span className={`${className} avatar-fallback`} aria-label="Chef Mateo">CM</span>
    : <img className={className} src="https://lh3.googleusercontent.com/aida/ALJJyrBkL_DsydVJdARjNjho7U9s-t_pgiMEq2nhSiTXt-CIIwlZ5AsJM55jTMNXjB1KYHVlw16OtfPKPiKZEy1rYQtCA41jQAPFjPuiSW7MUMmA-PQLsBDa-JaknZvEyrltMjPKAkRP_MWKMrda19lXzJmATpGmE46j-q4ei_ui1RWSt0MVvGSE1sMsAezvYJb10LZr9EKQzWFFS5Zazfv0yDGjCKjnY9S8kRQ8uLOukCCM5me56N8cGqs6ybC7b3H0nA" alt="Chef Mateo profile" onError={() => setHasImageError(true)} />
}

function NotificationsPanel() {
  return <div className="popover-panel notification-panel" id="notification-panel" role="region" aria-label="Notifications">
    <div className="popover-heading"><strong>Notifications</strong><span>3 unread</span></div>
    {recentActivity.slice(0, 3).map((activity) => <article key={activity.id} className="notification-item"><span className={`activity-dot tone-${activity.tone}`} /><div><strong>{activity.actor}</strong><p>{activity.description}</p><small>{activity.time}</small></div></article>)}
    <p className="mock-note">Demo notifications · Local preview only</p>
  </div>
}

function ProfilePanel() {
  return <div className="popover-panel profile-panel" id="profile-panel" role="region" aria-label="Profile menu">
    <div className="profile-menu-person"><ProfileAvatar compact /><span><strong>Chef Mateo</strong><small>Verde Bistro</small></span></div>
    <span className="profile-menu-note">Demo profile · Sign-in is not connected</span>
  </div>
}

export default function DonorTopbar({ onCreateDonation }) {
  const [openPanel, setOpenPanel] = useState(null)
  const notificationsOpen = openPanel === 'notifications'
  const profileOpen = openPanel === 'profile'

  useEffect(() => {
    if (!openPanel) return undefined
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setOpenPanel(null)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [openPanel])

  return <header className="donor-topbar">
    <div className="welcome-copy"><span className="welcome-eyebrow">Welcome back, Chef Mateo</span><h1>Verde Bistro</h1><p>Thursday evening rescue window is open</p></div>
    <div className="topbar-actions">
      <button className="create-donation-button" type="button" onClick={onCreateDonation}><DashboardIcon name="add_circle" /><span>Create Donation</span></button>
      <div className="topbar-popover-wrap">
        <button className={`notification-button${notificationsOpen ? ' is-open' : ''}`} type="button" aria-label="View 3 unread notifications" aria-expanded={notificationsOpen} aria-controls="notification-panel" onClick={() => setOpenPanel(notificationsOpen ? null : 'notifications')}>
          <DashboardIcon name="notifications" /><span className="notification-count">3</span>
        </button>
        {notificationsOpen && <NotificationsPanel />}
      </div>
      <div className="topbar-popover-wrap">
        <button className={`profile-button${profileOpen ? ' is-open' : ''}`} type="button" aria-label="Open profile menu" aria-expanded={profileOpen} aria-controls="profile-panel" onClick={() => setOpenPanel(profileOpen ? null : 'profile')}>
          <ProfileAvatar /><span className="profile-name">Chef Mateo</span><DashboardIcon name="expand_more" />
        </button>
        {profileOpen && <ProfilePanel />}
      </div>
    </div>
  </header>
}
