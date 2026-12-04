import { recentActivity } from '../data/dashboardData.js'

export default function RecentActivity() {
  return <section className="dashboard-panel recent-activity-panel" id="recent-activity" aria-labelledby="recent-activity-title">
    <h2 id="recent-activity-title">Recent Activity</h2>
    <ul className="activity-list">{recentActivity.map((activity) => <li className="activity-entry" key={activity.id}>
      <span className={`activity-dot tone-${activity.tone}`} aria-hidden="true" />
      <div><p><strong>{activity.actor}</strong> {activity.description}</p><time>{activity.time}</time></div>
    </li>)}</ul>
    <p className="mock-note">Sample activity · Not connected to live updates</p>
  </section>
}
