import './App.css'

const impactStats = [
  { value: '48,250 kg', label: 'Food rescued', detail: 'Fresh produce & prepared meals kept out of landfills', tone: 'cream' },
  { value: '142,800', label: 'Meals shared', detail: 'Warm, nourishing plates served to neighbors', tone: 'orange' },
  { value: '86', label: 'Participating NGOs', detail: 'Verified shelters, pantries & community kitchens', tone: 'green' },
  { value: '9,410', label: 'Food rescues', detail: 'Completed pickups with 99.2% on-time handoff', tone: 'cream red' },
]

const steps = [
  { number: '01', icon: '▤', title: 'Share surplus food', body: 'Snap a quick photo of extra trays, loaves, or produce. A future listing flow could help add meal counts, dietary tags, and pickup windows.', note: 'Designed for a quick post', tone: 'coral' },
  { number: '02', icon: '✣', title: 'Get matched with nearby NGOs', body: 'SharePlate is planned to pair donations with verified local pantries and shelters based on capacity, distance, and food type.', note: 'Planned local matching', tone: 'yellow' },
  { number: '03', icon: '♧', title: 'Rescue and distribute food', body: 'When a pickup is coordinated, a volunteer courier or NGO driver can confirm the handoff and deliver food to the community.', note: 'Planned door-to-table flow', tone: 'green' },
]

const signals = [
  ['Distance', 'Prioritizes nearby organizations for peak freshness.'],
  ['Quantity', 'Matches batch size to each pantry’s storage capacity.'],
  ['Availability', 'Aligns pickup windows with active volunteer routes.'],
  ['Compatibility', 'Respects dietary needs, cold-chain rules, and allergens.'],
]

const features = [
  ['⌖', 'Smart food matching', 'Planned to route each surplus batch to a nearby organization that needs those ingredients and portions.'],
  ['✳', 'AI-assisted donation listing', 'A future listing assistant could estimate servings, allergens, and shelf life from a photo.'],
  ['▦', 'Verified pickup', 'A planned QR handoff could confirm collection and provide a clear food-safety timestamp.'],
  ['↗', 'Real-time notifications', 'Planned alerts will keep kitchens, drivers, and community pantries updated through each handoff.'],
]

const communities = [
  { image: 'photo-1556911220-bff31c812dba', alt: 'A chef preparing fresh food in a bright community kitchen', category: 'Restaurants & bakeries', title: 'Kitchens that care', quote: '“Instead of tossing unsold loaves and roasted veggies at closing, our team can pack them for families down the block.”', byline: 'A neighborhood kitchen' },
  { image: 'photo-1593113598332-cd288d649433', alt: 'Volunteers organizing food donations for a neighborhood pantry', category: 'NGOs & food hubs', title: 'Pantries with reach', quote: '“Predictable pickup details help our volunteers get ready to receive fresh food the same afternoon.”', byline: 'A community pantry' },
  { image: 'photo-1547592180-85f173990554', alt: 'A colorful spread of fresh produce ready to share', category: 'Individual donors', title: 'Everyday hosts', quote: '“After a neighborhood gathering, extra sealed food can find a home instead of going to waste.”', byline: 'A home donor' },
]

function Brand({ footer = false }) {
  return <a className={`brand${footer ? ' brand-footer' : ''}`} href="#home" aria-label="SharePlate home"><span className="brand-mark" aria-hidden="true">✚</span><span>SharePlate</span></a>
}

function ButtonLink({ href, children, secondary = false }) {
  return <a className={`button${secondary ? ' button-secondary' : ''}`} href={href}>{children}<span aria-hidden="true"> ↗</span></a>
}

function Navbar() {
  return <header className="site-header"><div className="container nav-wrap"><Brand /><nav aria-label="Main navigation"><a href="#home">Home</a><a href="#how-it-works">How it works</a><a href="#smart-matching">Explore donations</a><a href="#community">About</a></nav><div className="nav-actions"><a className="login-link" href="#community">Learn more</a><ButtonLink href="#final-cta">Join SharePlate</ButtonLink></div></div></header>
}

function Hero() {
  return <section className="hero-section" id="home"><div className="container hero-grid"><div className="hero-copy"><span className="eyebrow"><span className="eyebrow-dot" /> Neighborhood food rescue</span><h1>Good food.<br /><em>Better purpose.</em></h1><p>Rescue surplus food. Connect communities. Make every meal count.</p><div className="hero-actions"><ButtonLink href="#how-it-works">Donate food</ButtonLink><ButtonLink href="#smart-matching" secondary>Find food</ButtonLink></div><div className="hero-note"><span aria-hidden="true">✳</span> A little extra can go a long way.</div></div><div className="hero-visual"><img src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1200&q=85" alt="A colorful community table filled with fresh vegetables and bread" /><div className="visual-sticker">Zero<br />waste<span>✳</span></div><div className="photo-caption"><span className="caption-dot" /> Fresh surplus <i>·</i> Ready for pickup</div></div></div></section>
}

function Impact() {
  return <section className="impact-section" aria-labelledby="impact-title"><div className="container"><div className="section-heading impact-heading"><div><span className="eyebrow">A better kind of abundance</span><h2 id="impact-title">Every plate counts.</h2></div><p>Small acts add up to stronger, more connected neighborhoods.</p></div><p className="demo-note">Illustrative platform demo figures</p><div className="stats-grid">{impactStats.map((stat) => <article className={`stat-card ${stat.tone}`} key={stat.label}><span className="stat-icon" aria-hidden="true">✳</span><strong>{stat.value}</strong><h3>{stat.label}</h3><p>{stat.detail}</p><span className="demo-tag">Demo</span></article>)}</div></div></section>
}

function HowItWorks() {
  return <section className="section how-section" id="how-it-works"><div className="container"><div className="section-heading"><div><span className="eyebrow">Good food, moving forward</span><h2>How SharePlate works</h2></div><p>From kitchen counter to community table in three simple, coordinated steps.</p></div><div className="steps-grid">{steps.map((step) => <article className={`step-card ${step.tone}`} key={step.number}><div className="step-top"><span className="step-number">{step.number}</span><span className="step-icon" aria-hidden="true">{step.icon}</span></div><h3>{step.title}</h3><p>{step.body}</p><span className="step-note">{step.note} <span aria-hidden="true">↗</span></span></article>)}</div></div></section>
}

function Matching() {
  return <section className="matching-section section" id="smart-matching"><div className="container matching-grid"><div className="matching-copy"><span className="eyebrow">Thoughtful by design</span><h2>The right food.<br /><em>The right place.<br />Right on time.</em></h2><p>Good food shouldn’t sit waiting for phone calls. SharePlate is designed to connect donors and organizations by weighing four real-world signals.</p><ul className="signal-list">{signals.map(([name, description], i) => <li key={name}><span className="signal-number">0{i + 1}</span><span><strong>{name}</strong><small>{description}</small></span></li>)}</ul></div><div className="match-card"><div className="match-card-head"><span><span className="live-dot" /> Demonstration match</span><span className="match-score">98% fit</span></div><div className="match-place donor-place"><span className="place-symbol">✺</span><div><small>Donor kitchen</small><h3>Solstice Bakery</h3><p>42 artisan loaves & pastry trays</p></div></div><div className="match-connector"><span>↓ nearby match</span></div><div className="match-place ngo-place"><span className="place-symbol">⌂</span><div><small>Matched organization</small><h3>Harvest Table Hub</h3><p>1.4 km away · open until 9:00 PM</p></div></div><div className="match-details"><div><small>Pickup</small><strong>6:30 PM</strong></div><div><small>Portions</small><strong>42</strong></div><div><small>Food type</small><strong>Vegetarian</strong></div></div><div className="courier-line"><span className="courier-avatar">M</span><span>Example courier assignment</span><span className="eta">12 min ETA</span></div><div className="demo-note match-demo">Sample scenario — not a live donation</div><ButtonLink href="#final-cta" secondary>Explore how matching works</ButtonLink></div></div></section>
}

function Features() {
  return <section className="section features-section" id="features"><div className="container"><div className="section-heading"><div><span className="eyebrow">Made for people who care</span><h2>Built for speed & trust</h2></div><p>Every tool is designed to help move fresh food safely before it goes to waste.</p></div><div className="features-grid">{features.map(([icon, title, body], i) => <article className="feature-card" key={title}><span className={`feature-icon feature-icon-${i}`} aria-hidden="true">{icon}</span><h3>{title}</h3><p>{body}</p><span className="feature-arrow" aria-hidden="true">↗</span></article>)}</div></div></section>
}

function Community() {
  return <section className="section community-section" id="community"><div className="container"><div className="section-heading"><div><span className="eyebrow">Neighbors make it happen</span><h2>Powered by neighbors</h2></div><p>Restaurants, local NGOs, and everyday home cooks working side by side to keep good food in circulation.</p></div><div className="community-grid">{communities.map((person) => <article className="community-card" key={person.category}><img src={`https://images.unsplash.com/${person.image}?auto=format&fit=crop&w=900&q=80`} alt={person.alt} loading="lazy" /><div className="community-card-body"><span className="eyebrow">{person.category}</span><h3>{person.title}</h3><blockquote>{person.quote}</blockquote><span className="byline">— {person.byline}</span></div></article>)}</div></div></section>
}

function FinalCta() {
  return <section className="final-cta" id="final-cta"><div className="container cta-inner"><span className="eyebrow"><span className="eyebrow-dot" /> Good things start close to home</span><h2>Don’t waste<br />a good meal.</h2><p>Whether you run a bustling kitchen, coordinate a neighborhood pantry, or have extra groceries to share, every rescue starts with a simple connection.</p><ButtonLink href="mailto:hello@shareplate.org">Start rescuing food</ButtonLink><span className="cta-flower" aria-hidden="true">✳</span></div></section>
}

function Footer({ onNavigateToDashboard }) {
  return <footer className="site-footer"><div className="container footer-grid"><div className="footer-about"><Brand footer /><p>Connecting food donors, NGOs, and community volunteers to rescue surplus food and nourish neighborhoods.</p><span className="footer-motto">Good food belongs on a plate.</span></div><div><h3>Platform</h3><a href="#home">Home</a><a href="#how-it-works">How it works</a><a href="#smart-matching">Explore donations</a><a href="#community">About</a><a href="/donor-dashboard" onClick={onNavigateToDashboard}>Donor dashboard demo</a></div><div><h3>Say hello</h3><a href="mailto:hello@shareplate.org">hello@shareplate.org</a><span>Community food rescue</span><span>Made for neighbors, everywhere</span></div><div><h3>Follow along</h3><span>Social channels coming soon</span></div></div><div className="container footer-bottom"><span>© 2026 SharePlate Community Food Rescue</span><span>Concept landing page · No live service yet</span></div></footer>
}

function App({ onNavigateToDashboard }) {
  return <><a className="skip-link" href="#main-content">Skip to content</a><Navbar /><main id="main-content"><Hero /><Impact /><HowItWorks /><Matching /><Features /><Community /><FinalCta /></main><Footer onNavigateToDashboard={onNavigateToDashboard} /></>
}

export default App
