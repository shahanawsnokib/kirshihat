# KrishiHaat API design

This contract covers the planned Express TypeScript API. The scaffold currently exposes `GET /health`, which returns `{"status":"ok"}`. Feature routes use `/api`. Keep each feature in its own route, controller, service and Mongoose model where it owns a collection.

## Request conventions

- Use JSON for application endpoints, ObjectId strings for IDs, and ISO 8601 for timestamps. Interpret harvest dates and order cutoffs in `Asia/Dhaka`. Represent API money fields in BDT with up to two decimal places. Calculate and compare monetary values in integer poisha.
- Return objects under `data`, lists under `data` with `pagination: { page, limit, total, totalPages }`, and errors as `{"error":{"code":"VALIDATION_ERROR","message":"Check the order details.","fields":{"quantityKg":"Enter a whole number."}}}`. Return `201` for new resources and `204` for successful deletes.
- Use `400` for malformed or invalid input, `401` for missing or invalid authentication, `403` for wrong role or unverified operators, `404` for missing resources or records outside the caller's scope, and `409` when the current business state prevents the action. Use `429` for rate limits and `503` for temporary provider failures. Better Auth and payment redirects use their own response formats.
- Better Auth handles email/password and Google sessions under `/api/auth/*`. Protected application routes accept a bearer JWT. `verifyToken` verifies it, then `verifyUser`, `verifyOperator` or `verifyAdmin` checks the current user record. Derive ownership from the authenticated identity. Registration allows buyer or operator, starts operators unverified, and defaults invalid roles to buyer. Profile updates cannot alter email, role or verification.

## Routes

| Method and path | Access | Contract |
| --- | --- | --- |
| `GET /api/crops` | Public | List active crops. |
| `GET /api/batches` | Public | List open batches, including sold-out entries. Supports search, filters, sort and pagination. |
| `GET /api/batches/:id` | Public | Return public batch details and ordering eligibility. |
| `GET /api/profile`, `PATCH /api/profile` | Signed in | Read or update own name, photo, phone, district and address. Operators can update farm name. |
| `POST /api/orders` | Buyer | Validate and create an order, then initialize SSLCommerz sandbox checkout. |
| `GET /api/orders/my` | Buyer | List own orders with optional status filter. |
| `GET /api/orders/:id` | Buyer | Read own order and payment status for the checkout result screen. |
| `GET /api/payments/my` | Buyer | Own payment history, including valid, failed and cancelled attempts. |
| `GET /api/user/stats` | Buyer | Own order count, active orders, kg purchased and BDT spent. |
| `POST /api/batches` | Verified operator | Create an open batch from an active crop. Set stock and operator identity on the server. |
| `GET /api/operator/batches`, `GET /api/operator/batches/:id` | Operator | List or read own batches across all statuses. |
| `PATCH /api/batches/:id`, `DELETE /api/batches/:id` | Verified owner | Edit an open batch without reducing capacity below sold kg. Reject deletion if it would remove a batch with confirmed orders or break order history. |
| `PATCH /api/batches/:id/status` | Verified owner | Fulfil or cancel a batch and update affected orders. |
| `GET /api/batches/:id/orders` | Operator owner | Own batch's buyer list, delivery details and summary. |
| `GET /api/operator/stats` | Operator | Aggregate own batches, sold kg and valid BDT revenue. |
| `GET /api/admin/crops`, `POST /api/crops` | Admin | List all crops or create one. |
| `PATCH /api/crops/:id`, `DELETE /api/crops/:id` | Admin | Update, activate, deactivate or delete an unused crop. |
| `GET /api/admin/users`, `PATCH /api/admin/users/:id/verify` | Admin | List users by role or set an operator's `isVerified` to a boolean. |
| `GET /api/admin/batches`, `GET /api/admin/payments` | Admin | List all batches or transactions with optional status filters. Include valid revenue with payment results. |
| `GET /api/admin/stats` | Admin | Aggregate counts, verification backlog, valid BDT revenue and chart series. |
| `POST /api/ai/harvest-assistant` | Buyer | Accept `{ message }`, query relevant public batches and return `{ answer, batchIds }`. Keep Gemini credentials and prompts on the server. |

### Browse batches

`GET /api/batches?search=mango&category=Fruit&district=Rajshahi&sort=price-asc&page=1&limit=9`

Search title and crop name. Validate category, district and integer pagination server-side. Default to latest first and nine items. Support `price-asc`, `price-desc`, and `harvest-asc`. Apply an ID tie-breaker for stable pagination and count using the same filters. The client stores filters in the URL and resets page to 1 when filters or sort change. Home requests the six latest open, in-stock batches with `limit=6&inStock=true`.

### Checkout contract

```json
{
  "batchId": "665e186cab3012a4115ef701",
  "quantityKg": 5,
  "buyerPhone": "01700000000",
  "deliveryDistrict": "Dhaka",
  "deliveryAddress": "Demo delivery address"
}
```

The API derives buyer identity from auth, checks open status and harvest cutoff, validates whole kilograms within minimum and remaining stock, computes the total, and creates a pending/unpaid order with a unique transaction ID. Return `201` with `data: { orderId, tranId, totalAmount, currency, checkoutUrl }` after sandbox initialization. Stock changes only after verified payment. A gateway initialization error returns `503` and leaves the order recoverable. Each new payment attempt uses a unique transaction ID.

## SSLCommerz and fulfilment

| Method and path | Outcome |
| --- | --- |
| `POST /api/payments/sslcommerz/success` | Validate with SSLCommerz, finalize the order, then redirect to the frontend success route with the order ID. |
| `POST /api/payments/sslcommerz/fail` | Record the failed attempt and redirect to the frontend failure route. |
| `POST /api/payments/sslcommerz/cancel` | Record the cancelled attempt and redirect to the frontend cancel route. |

These provider endpoints accept form posts without a buyer JWT. Confirm success only after validating the provider response and matching transaction ID, amount and currency to the stored order. Use fixed, configured redirect origins. Checkout result pages fetch the order through the buyer-protected API before displaying details.

In a MongoDB transaction, make verified success idempotent by transaction ID, store one valid payment record, and conditionally decrement stock only while the batch is open with enough kilograms. Confirm the order when stock is allocated. If stock is gone or the batch closed, preserve the valid payment and mark the order `cancelled` / `refund_pending`. Map that outcome to a separate message on the success page. Failure and cancellation callbacks must never downgrade a paid order. A replay cannot decrement stock again.

Batch status changes accept `{ status }` and allow `open → dispatched → delivered` or `open → cancelled`. Update the batch and its affected orders together. Paid orders cancelled with the batch become refund pending.

## Verification cases

- Missing token, wrong role, unverified operator and access to another user's record.
- Invalid or expired harvest, sold-out batch, whole-kilogram minimum and server-computed totals.
- Search, filters, sort and page counts stay in sync. Inactive crops are unavailable for new batches.
- Invalid gateway validation, amount mismatch, duplicate callback and two concurrent valid payments for the last stock.
- Batch cancellation, status propagation, valid revenue totals and the AI provider failure state.
