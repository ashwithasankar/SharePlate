# SharePlate Agent and Contributor Guide

## Project overview

SharePlate is planned as a community food rescue platform that connects food donors with organizations and people who can use surplus food. Planned capabilities include a smart rescue matching engine, AI-assisted workflows, QR-based pickup verification, real-time notifications, impact analytics, and administration tools. This repository is currently a scaffold: do not describe planned capabilities as implemented.

## Technology stack

- Frontend: React, Vite, and Tailwind CSS (planned).
- Backend: Node.js and Express (planned).
- Data: MongoDB Atlas (planned).
- Real time: Socket.IO (planned).
- AI: provider and integration to be selected during product research.
- Language, package manager, and test runners: decide and document before implementation; do not assume one in scaffold files.

## Architecture conventions

- Keep the frontend and backend independently understandable, with clear API boundaries.
- Organize backend domain code by module. Modules should own their routes/controllers, service logic, data access, validation, and tests as appropriate; avoid premature abstraction.
- Keep shared contracts/documentation small and explicit. Do not duplicate domain logic across frontend and backend.
- Keep scheduled work in `backend/src/jobs`; Socket.IO transport concerns belong in `backend/src/sockets`.
- Frontend features belong in `frontend/src/features`; shared UI, hooks, utilities, routes, and service clients belong in their corresponding shared directories.
- Treat `frontend/design-reference` as source material for research and approved Google Stitch exports. Product research and UI/UX design precede frontend implementation.
- Record material architecture choices as numbered ADRs in `docs/adr`.
- Keep deployment configuration in `deployment`; do not add services or infrastructure before a documented need exists.

## Coding standards

- Prefer readable, typed, small modules with one clear responsibility.
- Validate external input at boundaries and return consistent, non-sensitive errors.
- Keep configuration in environment variables; provide sanitized examples only and never commit secrets.
- Document public API behavior and meaningful domain invariants.
- Follow the established formatter, lint rules, naming, and module conventions once selected; document changes here.

## Security requirements

- Never commit credentials, tokens, private keys, production data, or unredacted personal information.
- Enforce authentication and role/ownership authorization server-side; do not trust client-supplied roles or resource ownership.
- Validate and constrain request bodies, query parameters, uploads, and QR verification inputs.
- Use secure session/token handling, least-privilege database access, rate limits on sensitive actions, and safe CORS/cookie settings.
- Protect secrets and personal data in logs; use TLS in deployed environments.
- Treat AI output as untrusted input, minimize data sent to providers, and document provider/data retention decisions before integration.

## Testing guidelines

- Define test strategy in `docs/testing` before implementation. Add unit tests for domain rules, integration tests for API/database boundaries, and end-to-end coverage for critical user journeys as the application develops.
- Keep tests deterministic, isolated, and free of real user data or production credentials.
- Tests must not rely on a live Atlas database or external AI provider; use controlled test doubles or explicitly managed test resources.
- Report what was actually run and its result. Do not invent test or deployment evidence; store genuine reports under `evidence` when appropriate.

## Git conventions

- Use focused changes and descriptive imperative commit subjects, optionally prefixed by area (for example, `docs: define API conventions`).
- Do not commit generated output, local environment files, dependencies, or evidence placeholders presented as real evidence.
- Keep changes reviewable; update relevant documentation alongside architectural changes.

## Codex agent instructions

- Inspect existing files and local instructions before editing. Preserve user work and do not overwrite existing content without review.
- Follow the user's requested phase and scope. Do not implement features, create React components, install dependencies, or initialize services during the research/design phase.
- Treat empty folders as structural placeholders, not completed functionality. Add `.gitkeep` only where Git needs to retain an otherwise empty directory.
- Prefer the smallest modular solution that meets a documented need. Ask when a material product or security decision cannot be inferred.
- Never claim research, tests, or deployment steps occurred unless they actually did.
