# Testing documentation

This directory defines the test approach before application implementation. No test runner or dependency is selected in the scaffold.

## Planned layers

- **Unit:** domain rules, validation, matching decisions, analytics calculations, and UI behavior in isolation.
- **Integration:** API routes with controlled database access, authentication/authorization boundaries, Socket.IO events, and QR pickup verification.
- **End-to-end:** critical donor, recipient, volunteer, and administrator journeys against a disposable test environment.

## Working rules

- Keep test data synthetic and deterministic; isolate state between cases.
- Stub AI providers and external services by default. Tests must not incur provider costs or depend on network availability.
- Never use production credentials or production personal data. Avoid requiring a live Atlas database for routine tests.
- Include negative cases for authorization, invalid input, duplicate pickup verification, expired/invalid QR tokens, and failure/retry paths where relevant.
- Record the command, scope, date, and actual outcome for any test report. Store generated reports in `evidence/test-reports/`; do not add empty or fabricated reports.

## Decisions still needed

Choose test frameworks and scripts after the frontend/backend language and package-management conventions are settled. Document the choice here and in the relevant ADR before adding test infrastructure.
