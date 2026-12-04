import { useEffect, useRef, useState } from 'react'
import DashboardIcon from './DashboardIcon.jsx'

function DialogShell({ title, description, onClose, children, className = '' }) {
  const dialogRef = useRef(null)

  useEffect(() => {
    dialogRef.current?.focus()
  }, [])

  return <div className="dialog-scrim" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
    <section className={`dashboard-dialog ${className}`} role="dialog" aria-modal="true" aria-labelledby="dialog-title" aria-describedby="dialog-description" tabIndex={-1} ref={dialogRef}>
      <header className="dialog-header"><div><span className="dialog-kicker">Verde Bistro · Demo</span><h2 id="dialog-title">{title}</h2></div><button className="icon-button" type="button" aria-label="Close dialog" onClick={onClose}><DashboardIcon name="close" /></button></header>
      <p className="dialog-description" id="dialog-description">{description}</p>
      {children}
    </section>
  </div>
}

export function DonationFormDialog({ donation, onSave, onClose }) {
  const [form, setForm] = useState(() => ({ item: donation?.item ?? '', quantity: donation?.quantity ?? '', deadline: donation?.deadline ?? '', partner: donation?.partner ?? 'Open for NGO requests' }))
  const isEditing = Boolean(donation)

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }))
  }

  function submit(event) {
    event.preventDefault()
    onSave({ ...donation, ...form, status: donation?.status ?? 'Open', action: 'Edit' })
  }

  return <DialogShell title={isEditing ? 'Edit Donation' : 'Create Donation'} description="This form saves a sample listing in local page state only. It is not sent to a backend." onClose={onClose}>
    <form className="donation-form" onSubmit={submit}>
      <label>Food item<input name="item" value={form.item} onChange={updateField} placeholder="e.g. Seasonal vegetable boxes" required /></label>
      <label>Quantity<input name="quantity" value={form.quantity} onChange={updateField} placeholder="e.g. 12 portions" required /></label>
      <label>Pickup deadline<input name="deadline" value={form.deadline} onChange={updateField} placeholder="e.g. Today, 7:30 PM" required /></label>
      <label>Listing note<input name="partner" value={form.partner} onChange={updateField} placeholder="Open for NGO requests" /></label>
      <div className="dialog-actions"><button className="request-decline" type="button" onClick={onClose}>Cancel</button><button className="request-accept" type="submit">{isEditing ? 'Save changes' : 'Add demo listing'}</button></div>
    </form>
  </DialogShell>
}

function qrIsFilled(index) {
  const inFinder = (startRow, startCol) => {
    const row = Math.floor(index / 9)
    const col = index % 9
    const localRow = row - startRow
    const localCol = col - startCol
    if (localRow < 0 || localRow > 2 || localCol < 0 || localCol > 2) return false
    return localRow === 0 || localRow === 2 || localCol === 0 || localCol === 2 || (localRow === 1 && localCol === 1)
  }

  return inFinder(0, 0) || inFinder(0, 6) || inFinder(6, 0) || ((index * 7 + index % 5) % 3 !== 0)
}

export function QrVerificationDialog({ donation, onClose }) {
  return <DialogShell title="Pickup QR Code" description="A visual-only sample for the pickup verification concept. This code does not scan or verify a real handoff." onClose={onClose} className="qr-dialog">
    <div className="qr-demo-wrap"><div className="mock-qr" role="img" aria-label="Decorative mock QR pattern, not scannable">{Array.from({ length: 81 }, (_, index) => <span className={qrIsFilled(index) ? 'qr-cell is-filled' : 'qr-cell'} key={index} />)}</div></div>
    <div className="qr-donation-name"><DashboardIcon name="lunch_dining" /><span><strong>{donation.item}</strong><small>{donation.quantity} · {donation.deadline}</small></span></div>
    <p className="mock-note dialog-demo-note">Demo QR · No pickup will be verified</p>
    <button className="request-accept dialog-full-button" type="button" onClick={onClose}>Done</button>
  </DialogShell>
}

export function SettingsDialog({ onClose }) {
  const [pickupAlerts, setPickupAlerts] = useState(true)
  const [requestAlerts, setRequestAlerts] = useState(true)

  return <DialogShell title="Dashboard Settings" description="Preview-only preferences held in local component state." onClose={onClose}>
    <div className="settings-options">
      <label><span><strong>Pickup reminders</strong><small>Local demo preference</small></span><input type="checkbox" checked={pickupAlerts} onChange={(event) => setPickupAlerts(event.target.checked)} /></label>
      <label><span><strong>NGO request alerts</strong><small>Local demo preference</small></span><input type="checkbox" checked={requestAlerts} onChange={(event) => setRequestAlerts(event.target.checked)} /></label>
    </div>
    <p className="mock-note dialog-demo-note">Settings are not saved or connected to notifications</p>
    <button className="request-accept dialog-full-button" type="button" onClick={onClose}>Done</button>
  </DialogShell>
}
