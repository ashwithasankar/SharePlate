# SharePlate frontend

This React + Vite frontend contains the public landing page and a donor dashboard concept demo. The dashboard is entirely frontend-only: its sample content and interactions are local React state and are not sent to a backend.

## Routes

- `/` — public SharePlate landing page (`src/App.jsx`). Existing section links remain in-page anchors.
- `/donor-dashboard` — donor dashboard (`src/features/donor-dashboard/DonorDashboard.jsx`). The small path switch is in `src/AppRouter.jsx`; no routing package is used.

The landing page footer links to the dashboard demo. Browser back/forward navigation between the two routes is supported.

## Donor dashboard

The dashboard follows `design-reference/stitch-exports/donor-dashboard.html`: forest green navigation, cream surfaces, warm yellow/orange panels, tomato red status accents, Anton display type, DM Sans body type, bold borders, rounded corners, and offset shadows. Dashboard-specific tokens and responsive styles are scoped in `src/features/donor-dashboard/donor-dashboard.css`.

Reusable components live in `src/features/donor-dashboard/components/`; sample donations, KPIs, requests, chart values, activity, and navigation live in `data/dashboardData.js`. The desktop sidebar, mobile drawer, table, request cards, weekly chart, and activity list use the export's sample content.

Create and edit actions update local sample listings. NGO Accept/Decline buttons update local request state. Track opens a mock pickup view, QR Code opens a decorative non-scannable verification preview, and the notification, profile, and settings controls open local panels. None of these actions represents a real donation, pickup, account, notification, or AI match.

The supplied export references a remote profile image; the interface falls back to initials if it cannot load. Anton and DM Sans are loaded from Google Fonts when available, with system fallbacks. No package dependencies were added.

## Development

From this directory:

- `npm run dev` starts the Vite development server.
- `npm run lint` runs ESLint.
- `npm run build` creates the production bundle.

The project uses React 19 and Vite. The dashboard route uses the browser History API and the Vite SPA fallback.

## Design source

The landing page follows the approved Google Stitch preview linked in its original brief. The donor dashboard uses `design-reference/stitch-exports/donor-dashboard.html` as its source. The export is retained as reference material; its standalone Tailwind and DOM-manipulating scripts are not shipped by the React implementation.
