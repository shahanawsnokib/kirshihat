# KrishiHaat

A farm-to-home harvest pre-order platform for Bangladesh. This workspace contains the development scaffold for Assignment 10, Category 0008.

## Local setup

Use Node.js 22, npm, and an existing MongoDB instance such as MongoDB Atlas or a native local installation. Set `MONGODB_URI` in `server/.env`. The payment workflow will need a MongoDB replica set or sharded cluster for transactions.

```powershell
Copy-Item client/.env.local.example client/.env.local
Copy-Item server/.env.example server/.env
npm --prefix client ci
npm --prefix server ci
```

In separate terminals, start the client with `npm --prefix client run dev` and the API with `npm --prefix server run dev`. Open the client at `http://localhost:3000` and check the API at `http://localhost:5000/health`. The starter routes run without provider credentials.

## Checks

```sh
npm --prefix client run lint
npm --prefix client run typecheck
npm --prefix client run build
npm --prefix server run build
npm --prefix server test
```

## Project files

- `client/` contains the Next.js App Router project with TypeScript, Tailwind CSS v4, and shadcn/ui.
- `server/` contains the Express TypeScript project.
- `AGENTS.md` describes the rules for agents working in this workspace.
- [API design](docs/api-design.md) documents endpoints, permissions, and payment callbacks.

- [Architecture](docs/architecture.md) covers roles, collection ownership and payment states.
- [Implementation plan](docs/implementation-plan.md) maps the assignment to verification steps.
- [Development flowchart](docs/development-workflow.md) shows the path from local setup to submission.

To add a shadcn/ui component, run `npx shadcn@latest add <component>` from `client/`.

## Submission

Publish `client/` and `server/` as separate repositories. Record their URLs, the live site URL, demo credentials for each role, and the completed features before handoff. Keep production credentials and provider secrets in environment variables.
