import { ngoRequests } from '../data/dashboardData.js'
import NgoRequestCard from './NgoRequestCard.jsx'

export default function NgoRequests({ requests, onDecision }) {
  const pendingCount = requests.filter((request) => !request.status).length

  return <section className="dashboard-panel requests-panel" id="ngo-requests" aria-labelledby="ngo-requests-title">
    <div className="panel-heading"><h2 id="ngo-requests-title">NGO Requests</h2><span className="new-request-count">{pendingCount} New</span></div>
    <div className="requests-list">{requests.map((request) => <NgoRequestCard key={request.id} request={request} onDecision={onDecision} />)}</div>
    <span className="sr-only">{ngoRequests.length} requests in the sample dashboard</span>
  </section>
}
