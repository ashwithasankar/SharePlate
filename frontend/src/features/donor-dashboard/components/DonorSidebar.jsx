import { donorNavigation } from '../data/dashboardData.js'
import DashboardIcon from './DashboardIcon.jsx'

function SidebarLink({ item, activeSection, onAction, onNavigate, requestCount }) {
  const badge = item.id === 'ngo-requests' ? requestCount : item.badge
  const content = <><DashboardIcon name={item.icon} /><span>{item.label}</span>{badge > 0 && <span className="sidebar-badge">{badge}</span>}</>
  const className = `sidebar-link${activeSection === item.id ? ' is-active' : ''}`

  if (item.action) {
    return <button className={className} type="button" onClick={() => { onAction(item.action); onNavigate?.() }}>{content}</button>
  }

  return <a className={className} href={item.href} aria-current={activeSection === item.id ? 'page' : undefined} onClick={onNavigate}>{content}</a>
}

function SidebarBrand({ onNavigateHome }) {
  return <a className="dashboard-brand" href="/" onClick={onNavigateHome} aria-label="SharePlate home">
    <span className="dashboard-brand-mark" aria-hidden="true"><DashboardIcon name="add_circle" /></span>
    <span>SharePlate</span>
  </a>
}

function SidebarNavigation({ activeSection, onAction, onNavigate, requestCount }) {
  return <nav className="sidebar-navigation" aria-label="Donor navigation">
    {donorNavigation.map((item) => <SidebarLink key={item.id} item={item} activeSection={activeSection} onAction={onAction} onNavigate={onNavigate} requestCount={requestCount} />)}
  </nav>
}

function KitchenPartner() {
  return <section className="kitchen-partner" aria-label="Verified kitchen partner">
    <span className="partner-label">Verified Kitchen</span>
    <strong>Verde Bistro</strong>
    <p>Zero-waste partner since 2024</p>
  </section>
}

export default function DonorSidebar({ activeSection, onAction, onNavigateHome, requestCount }) {
  return <aside className="donor-sidebar" aria-label="Dashboard sidebar">
    <div className="sidebar-top"><SidebarBrand onNavigateHome={onNavigateHome} /><SidebarNavigation activeSection={activeSection} onAction={onAction} requestCount={requestCount} /></div>
    <KitchenPartner />
  </aside>
}

export function DonorMobileHeader({ isOpen, onToggle, activeSection, onAction, onClose, onNavigateHome, requestCount }) {
  return <>
    <header className="donor-mobile-header">
      <SidebarBrand onNavigateHome={onNavigateHome} />
      <button className="mobile-menu-toggle" type="button" aria-label={isOpen ? 'Close dashboard menu' : 'Open dashboard menu'} aria-expanded={isOpen} aria-controls="donor-mobile-drawer" onClick={onToggle}>
        <DashboardIcon name={isOpen ? 'close' : 'menu'} />
      </button>
    </header>
    {isOpen && <button className="mobile-drawer-backdrop" type="button" aria-label="Close dashboard menu" onClick={onClose} />}
    <aside id="donor-mobile-drawer" className={`donor-mobile-drawer${isOpen ? ' is-open' : ''}`} aria-label="Mobile donor navigation" aria-hidden={!isOpen} inert={!isOpen}>
      <div className="drawer-brand-row"><SidebarBrand onNavigateHome={onNavigateHome} /><button className="icon-button drawer-close" type="button" aria-label="Close dashboard menu" onClick={onClose}><DashboardIcon name="close" /></button></div>
      <SidebarNavigation activeSection={activeSection} onAction={onAction} onNavigate={onClose} requestCount={requestCount} />
      <KitchenPartner />
    </aside>
  </>
}
