import DashboardIcon from './DashboardIcon.jsx'

export default function StatCard({ stat }) {
  return <article className={`donor-stat-card stat-${stat.tone}`}>
    <div className="stat-card-top"><span className="stat-label">{stat.label}</span><span className="stat-icon-wrap"><DashboardIcon name={stat.icon} /></span></div>
    <strong className="stat-value">{stat.value}</strong>
    <p>{stat.note}</p>
  </article>
}
