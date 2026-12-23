# KrishiHaat implementation and verification

| Stage | Work | Acceptance check |
| --- | --- | --- |
| Foundation | Client and API setup, environment templates, MongoDB connection, lint and build workflows | Client home and API health start independently |
| Identity and crops | BetterAuth, Google sign-in, profiles, role checks, admin crop CRUD | Reload a private URL, reject role escalation, verify an operator |
| Harvest batches | Operator batch management, public listing and detail, URL search, filters, sorting and nine-item pagination | Validate ownership, future harvest dates and inventory edits. Preserve filters on reload. |
| Orders and payments | Calculate totals server-side, create sandbox checkout, validate callback, finalize atomically | Test success, failure, cancel, callback replay and two payments competing for final stock |
| Dashboards and AI | Buyer orders/history, operator and admin aggregations, admin chart, Gemini Harvest Assistant | Verify each dashboard's data scope, AI loading and error states, and responsive layouts |
| Submission | Seed data, production deployment, separate client and server GitHub repos | Test real deployment URLs, deep-link reloads, auth and CORS, payment callbacks, and demo accounts |

Use at least eight crops, two verified operators, ten batches covering open, sold out, dispatched and delivered states, and several paid orders. Submission requires a live URL, test credentials for all three roles, and at least 20 meaningful client commits and 12 server commits. Add optional features after the four challenges are verified.
