# KrishiHaat architecture

KrishiHaat lets buyers pre-order upcoming harvests from verified farmer groups. The Next.js App Router client handles public pages and role dashboards. The Express API owns authorization, pricing, inventory, and provider integrations.

See the [system diagram](system-diagram.md) for the project components and their connections.

See the [API design](api-design.md) for route contracts, permissions, and provider callbacks.

## Roles and routes

| Role | Access |
| --- | --- |
| Public | Home, harvest listings and details, About, login and registration |
| Buyer (`user`) | Pre-order and payment results, own orders and payments, Gemini Harvest Assistant |
| Operator | Own batches, assigned batch buyers and order details, fulfilment and revenue. Batch mutations require admin verification. |
| Admin | Crop CRUD, operator verification, users, all batches and transactions, platform analytics |
| All authenticated roles | Profile updates. Email and role are read-only. |

Use one responsive dashboard shell under `/dashboard`. Restore the auth session before enforcing page access on reload. Verify JWTs and look up current roles server-side for protected API actions.

## Data ownership

| Collection | Responsibility |
| --- | --- |
| `users` | BetterAuth users with role, contact fields, farm name and verification state. Use the same collection from Mongoose. |
| `crops` | Master crop data, category and active state |
| `batches` | Crop snapshot, operator, district, harvest date, inventory and pricing |
| `orders` | Buyer and batch snapshots, delivery information, price, quantity, transaction ID and status |
| `payments` | SSLCommerz attempts and outcomes for history and aggregation |

BetterAuth may manage separate session, account and verification collections. Index transaction IDs and fields used for ownership, listing, and status filtering. Preserve ownership if a profile changes and use the authenticated identity for queries.

## State changes

1. The buyer places a whole-kilogram order. The API checks minimum order, remaining stock, open status, and the harvest cutoff, then computes the BDT total and starts SSLCommerz sandbox checkout.
2. The server validates the gateway response against the transaction ID, amount and currency. Finalize exactly once in a MongoDB transaction. Conditionally decrement stock and confirm the order, or record the valid payment and flag the order as cancelled with refund pending if stock is gone or the batch is closed.
3. The owner moves open batches to dispatched and then delivered, or cancels an open batch. Propagate changes to orders. A cancelled batch sends its paid orders to refund pending.
4. The Gemini Harvest Assistant receives relevant public batch data from the API. The server keeps the Gemini key private and provides a bounded, KrishiHaat-specific prompt.
