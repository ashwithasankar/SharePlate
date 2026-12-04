const iconGlyphs = {
  dashboard: '▦',
  add_circle: '+',
  lunch_dining: '≋',
  handshake: '⌁',
  local_shipping: '▰',
  history: '◷',
  settings: '⚙',
  close: '×',
  menu: '☰',
  notifications: '♢',
  volunteer_activism: '✚',
  restaurant: '✦',
  inventory_2: '▤',
  verified: '✓',
  rate_review: '✎',
  qr_code_2: '▦',
  edit: '✎',
  auto_awesome: '✦',
  cancel: '×',
  check_circle: '✓',
  storefront: '▤',
  location_on: '⌖',
  arrow_back: '←',
  expand_more: '⌄',
  info: 'i',
}

export default function DashboardIcon({ name, className = '' }) {
  return <span className={`dashboard-icon icon-${name} ${className}`} aria-hidden="true">{iconGlyphs[name] ?? '•'}</span>
}
