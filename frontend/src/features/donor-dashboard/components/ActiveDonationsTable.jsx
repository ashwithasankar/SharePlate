import DashboardIcon from './DashboardIcon.jsx'

function DonationAction({ donation, onAction }) {
  const actionIcons = { Track: 'near_me', Review: 'rate_review', 'QR Code': 'qr_code_2', Edit: 'edit' }
  const actionClass = donation.action === 'QR Code' ? 'donation-action action-qr' : 'donation-action'

  return <button className={actionClass} type="button" onClick={() => onAction(donation)}>
    <DashboardIcon name={actionIcons[donation.action]} />{donation.action}
  </button>
}

export default function ActiveDonationsTable({ donations, onAction }) {
  return <section className="dashboard-panel donations-panel" id="active-donations" aria-labelledby="active-donations-title">
    <div className="panel-heading donations-heading"><div><h2 id="active-donations-title">Active Food Donations</h2><p>Live surplus batches queued for NGO pickup</p></div><span className="active-batch-count">{donations.length} Active Batches</span></div>
    <div className="donation-table-scroll"><table className="donation-table">
      <thead><tr><th scope="col">Food Item</th><th scope="col">Quantity</th><th scope="col">Pickup Deadline</th><th scope="col">Status</th><th scope="col">Actions</th></tr></thead>
      <tbody>{donations.map((donation) => <tr key={donation.id}>
        <td data-label="Food Item"><strong className="donation-item-name">{donation.item}</strong><small>{donation.partner}</small></td>
        <td data-label="Quantity">{donation.quantity}</td>
        <td data-label="Pickup Deadline">{donation.deadline}</td>
        <td data-label="Status"><span className={`donation-status status-${donation.status.toLowerCase().replaceAll(' ', '-')}`}><span />{donation.status}</span></td>
        <td data-label="Actions"><DonationAction donation={donation} onAction={onAction} /></td>
      </tr>)}</tbody>
    </table></div>
    <p className="mock-note panel-footnote">Sample listings · Changes stay in this browser preview</p>
  </section>
}
