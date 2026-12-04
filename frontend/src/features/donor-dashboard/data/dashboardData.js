export const initialDonations = [
  {
    id: 'sourdough-rye',
    item: 'Sourdough & Rye Loaves',
    partner: 'Harvest Table Hub · Bakery',
    quantity: '42 loaves (18 kg)',
    deadline: 'Today, 6:30 PM',
    status: 'Matched',
    action: 'Track',
  },
  {
    id: 'herb-root-vegetables',
    item: 'Herb Root Vegetables',
    partner: '2 NGO requests waiting',
    quantity: '28 portions (12 kg)',
    deadline: 'Today, 7:15 PM',
    status: 'Requested',
    action: 'Review',
  },
  {
    id: 'tomato-basil-soup',
    item: 'Tomato & Basil Soup',
    partner: 'Courier Maya R. · 12 mins away',
    quantity: '16 quarts (15 kg)',
    deadline: 'Today, 8:00 PM',
    status: 'En Route',
    action: 'QR Code',
  },
  {
    id: 'citrus-apple-crates',
    item: 'Citrus & Apple Crates',
    partner: 'Fresh produce · Ambient storage',
    quantity: '3 crates (24 kg)',
    deadline: 'Tomorrow, 10:00 AM',
    status: 'Open',
    action: 'Edit',
  },
]

export const kpis = [
  { label: 'Total Donations', value: '128', note: '+14 surplus batches this month', icon: 'volunteer_activism', tone: 'cream' },
  { label: 'Meals Rescued', value: '3,840', note: '1,120 kg kept out of landfill', icon: 'restaurant', tone: 'yellow' },
  { label: 'Active Listings', value: '4', note: '2 matched · 2 awaiting pickup', icon: 'inventory_2', tone: 'orange' },
  { label: 'Completed Pickups', value: '124', note: '99.2% on-time handoff score', icon: 'verified', tone: 'green' },
]

export const weeklyMeals = [
  { day: 'Mon', value: 38, tone: 'green' },
  { day: 'Tue', value: 44, tone: 'green' },
  { day: 'Wed', value: 32, tone: 'yellow' },
  { day: 'Thu', value: 64, tone: 'orange' },
  { day: 'Fri', value: 56, tone: 'green' },
  { day: 'Sat', value: 48, tone: 'red' },
  { day: 'Sun', value: 30, tone: 'yellow' },
]

export const ngoRequests = [
  {
    id: 'eastside-pantry',
    name: 'Eastside Pantry',
    distance: '1.1 km away',
    match: '97%',
    item: 'Herb Root Vegetables',
    quantity: '28 portions',
    note: 'for 7:00 PM dinner service',
  },
  {
    id: 'st-jude-kitchen',
    name: 'St. Jude Kitchen',
    distance: '2.3 km away',
    match: '94%',
    item: 'Citrus & Apple Crates',
    quantity: '3 crates',
    note: "for tomorrow's morning baskets",
  },
]

export const recentActivity = [
  { id: 'pickup-focaccia', actor: 'Maya R.', description: 'picked up 24 trays of Rosemary Focaccia', time: '18 mins ago', tone: 'green' },
  { id: 'confirmed-loaves', actor: 'Harvest Table Hub', description: 'confirmed 42 Sourdough Loaves', time: '45 mins ago', tone: 'orange' },
  { id: 'tagged-soup', actor: 'AI Listing Tool', description: 'tagged 16 qt Tomato & Basil Soup', time: '2 hours ago', tone: 'red' },
  { id: 'milestone', actor: 'Verde Bistro', description: 'crossed 3,800+ Meals Rescued', time: 'Yesterday', tone: 'yellow' },
]

export const donorNavigation = [
  { id: 'overview', label: 'Overview', icon: 'dashboard', href: '#overview' },
  { id: 'create-donation', label: 'Create Donation', icon: 'add_circle', action: 'create' },
  { id: 'active-donations', label: 'My Donations', icon: 'lunch_dining', href: '#active-donations' },
  { id: 'ngo-requests', label: 'NGO Requests', icon: 'handshake', href: '#ngo-requests', badge: '2' },
  { id: 'pickup-tracking', label: 'Pickup Tracking', icon: 'local_shipping', action: 'tracking' },
  { id: 'impact-chart', label: 'Donation History', icon: 'history', href: '#impact-chart' },
  { id: 'settings', label: 'Settings', icon: 'settings', action: 'settings' },
]
