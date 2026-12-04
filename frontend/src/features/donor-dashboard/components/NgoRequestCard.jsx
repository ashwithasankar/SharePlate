import DashboardIcon from './DashboardIcon.jsx'

export default function NgoRequestCard({ request, onDecision }) {
  const resolved = request.status === 'Accepted' || request.status === 'Declined'

  return <article className={`ngo-request-card${resolved ? ' request-resolved' : ''}`}>
    <div className="request-heading"><div><h3>{request.name}</h3><p>{request.distance}<span aria-hidden="true"> · </span>{request.match} AI Match</p></div><span className="match-stamp"><DashboardIcon name="auto_awesome" />{request.match}</span></div>
    <p className="request-copy">Requesting <strong>{request.quantity}</strong> of {request.item} {request.note}.</p>
    {resolved
      ? <div className={`request-result result-${request.status.toLowerCase()}`} role="status"><DashboardIcon name={request.status === 'Accepted' ? 'check_circle' : 'cancel'} />Request {request.status.toLowerCase()} in this demo</div>
      : <footer className="request-actions"><button className="request-accept" type="button" onClick={() => onDecision(request.id, 'Accepted')}>Accept</button><button className="request-decline" type="button" onClick={() => onDecision(request.id, 'Declined')}>Decline</button></footer>}
  </article>
}
