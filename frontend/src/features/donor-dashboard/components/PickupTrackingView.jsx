import DashboardIcon from './DashboardIcon.jsx'

export default function PickupTrackingView({ donation, onBack, onOpenQr }) {
  return <main className="tracking-view" id="pickup-tracking">
    <button className="tracking-back" type="button" onClick={onBack}><DashboardIcon name="arrow_back" />Back to overview</button>
    <div className="tracking-heading"><span className="dashboard-eyebrow">Sample pickup</span><h1>Pickup Tracking</h1><p>Follow the sample handoff for this donation.</p></div>
    <section className="tracking-card" aria-labelledby="tracking-donation-title">
      <div className="tracking-status"><span className="tracking-status-dot" /><span>Demo status · Matched</span><small>Preview only</small></div>
      <h2 id="tracking-donation-title">{donation.item}</h2><p className="tracking-quantity">{donation.quantity}</p>
      <div className="tracking-route"><div className="route-point"><span className="route-icon"><DashboardIcon name="storefront" /></span><span><small>Donor kitchen</small><strong>Verde Bistro</strong></span></div><div className="route-line"><span>Example route · Not live</span></div><div className="route-point"><span className="route-icon route-destination"><DashboardIcon name="location_on" /></span><span><small>Pickup partner</small><strong>{donation.partner.split(' · ')[0]}</strong></span></div></div>
      <div className="tracking-facts"><div><small>Pickup window</small><strong>{donation.deadline}</strong></div><div><small>Courier</small><strong>Sample assignment</strong></div></div>
      <div className="tracking-actions"><button className="request-decline" type="button" onClick={() => onOpenQr(donation)}><DashboardIcon name="qr_code_2" />Open QR verification</button><p className="mock-note">Mock pickup tracking · No location data or courier updates</p></div>
    </section>
  </main>
}
