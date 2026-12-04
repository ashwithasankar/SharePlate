# SharePlate

SharePlate is a planned AI-powered community food rescue platform. Its intended scope includes connecting surplus food donors with recipient organizations, smart rescue matching, QR-based pickup verification, real-time notifications, impact analytics, and an admin dashboard.

This repository contains the project scaffold and planning documents. Application features, integrations, dependencies, and deployment services have not been implemented or selected yet.

## Planned stack

- React, Vite, Tailwind CSS
- Node.js, Express
- MongoDB Atlas
- Socket.IO
- AI integration (provider to be selected during product research)

## Repository layout

- `frontend/` — planned web client, organized by feature; `design-reference/` holds Google Stitch exports and screenshots.
- `backend/` — planned Express application, organized into domain modules, shared server concerns, sockets, and scheduled jobs.
- `shared/` — small cross-application documentation/contracts area.
- `docs/` — product requirements, architecture, database, API, lifecycle, ADR, and testing documentation.
- `tests/` — frontend, backend, integration, and end-to-end test locations.
- `deployment/` — future environment and deployment scripts/configuration.
- `evidence/` — locations for genuine project records and outputs; empty until evidence exists.
- `AGENTS.md` — architecture, coding, security, testing, Git, and agent guidance.

## Development workflow

Work phase by phase. The next milestone is product research followed by UI/UX design in Google Stitch. Save approved exports and screenshots in `frontend/design-reference/`, and document product decisions in `docs/`. After the design and requirements are reviewed, implement the frontend and backend in small vertical slices, adding tests and documentation with each capability. Select package tooling, AI provider, and deployment approach during the relevant planning phase rather than assuming them in this scaffold.

Before implementation, establish the supported runtime versions, package manager, environment variable contract, lint/format tools, and test runners. Never commit secrets; use sanitized examples for local configuration. See `AGENTS.md` and `docs/testing/README.md` for conventions.

## Current status

Scaffold and planning structure only. No application features, dependencies, research findings, tests, or deployment evidence are included.
