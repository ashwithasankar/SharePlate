import { kpis } from '../data/dashboardData.js'
import StatCard from './StatCard.jsx'

export default function DonorStats({ donationCount }) {
  return <section className="donor-stats-grid" aria-label="Donation overview metrics">
    {kpis.map((stat) => <StatCard key={stat.label} stat={stat.label === 'Active Listings' ? { ...stat, value: donationCount, note: donationCount === 4 ? stat.note : 'Local demo listings' } : stat} />)}
  </section>
}
