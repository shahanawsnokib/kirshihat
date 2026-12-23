# KrishiHaat development workflow

The flow starts with the local TypeScript client and Express server, then follows the assignment through deployment.

```mermaid
flowchart TD
    Start([Open the KrishiHaat project]) --> Install["Install client and server dependencies with npm ci"]
    Install --> Env["Copy environment templates and set MONGODB_URI in server/.env"]
    Env --> Run["Start the Next.js client and Express API in separate terminals"]
    Run --> Health{"Homepage and /health load?"}
    Health -->|No| Startup["Check environment, ports, and terminal errors"]
    Startup --> Run
    Health -->|Yes| Auth["Connect MongoDB and implement BetterAuth and role checks"]
    Auth --> Harvest["Build crop management, operator verification, and harvest listings"]
    Harvest --> Orders["Build pre-orders, SSLCommerz sandbox checkout, and inventory updates"]
    Orders --> Dash["Build role dashboards, analytics, and Gemini Harvest Assistant"]
    Dash --> Checks["Run lint, type checks, builds, and tests"]
    Checks --> Pass{"Do checks pass?"}
    Pass -->|No| Fix["Fix the failing check and rerun"]
    Fix --> Checks
    Pass -->|Yes| Deploy["Seed demo data and deploy client and API"]
    Deploy --> Smoke["Verify all roles, private-route reloads, and sandbox payments"]
    Smoke --> Ready{"Do live checks pass?"}
    Ready -->|No| Repair["Fix the deployment or application issue"]
    Repair --> Checks
    Ready -->|Yes| Submit([Submit live URL, demo accounts, and both repository links])
```

Keep meaningful commits throughout development. The assignment requires at least 20 client commits and 12 server commits.

[Local setup and commands](../README.md) · [Implementation checklist](implementation-plan.md)
