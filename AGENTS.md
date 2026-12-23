# KrishiHaat project agent

- Read [architecture](docs/architecture.md) and the [implementation plan](docs/implementation-plan.md) before changing a feature.
- Use strict TypeScript in both packages and reuse shadcn/ui primitives from `client/src/components/ui`.
- Keep the Next.js client and modular Express API independently buildable for separate submissions.
- Organize Express features by route, controller, service and model. Share BetterAuth's user collection with the Mongoose user model. Keep exactly five application collections.
- Derive identity and permissions from verified authentication. Check ownership and operator verification on the server.
- Compute BDT totals on the server. Validate SSLCommerz results and atomically finalize the payment, order and inventory on a replica set. Handle duplicate callbacks and refund-pending outcomes.
- Keep MongoDB, BetterAuth, JWT, SSLCommerz and Gemini secrets on the server. Use sandbox payments and demo identities.
- Check both builds before handoff. Add meaningful commits as features land. Track the assignment's 20 client and 12 server commit targets.
