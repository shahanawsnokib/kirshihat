# KrishiHaat system diagram

This diagram shows the target architecture for KrishiHaat. The current scaffold provides the Next.js starter page and Express health endpoint.

```mermaid
flowchart LR
    Buyer["Buyer"]
    Operator["Farmer group operator"]
    Admin["Admin"]

    subgraph Client["Next.js client · TypeScript and shadcn/ui"]
        Public["Public harvest listings"]
        BuyerUI["Pre-orders, order tracking and Harvest Assistant"]
        OperatorUI["Batch management and fulfilment"]
        AdminUI["Crops, operator verification and analytics"]
    end

    subgraph Server["Express API · TypeScript"]
        Routes["REST routes and controllers"]
        Auth["Better Auth, JWT and role checks"]
        Services["Crop, batch, order and payment services"]
        AI["Harvest Assistant service"]
        Models["Mongoose models"]
    end

    DB[("MongoDB<br/>users, crops, batches, orders, payments")]
    Google["Google sign-in"]
    Pay["SSLCommerz sandbox"]
    Gemini["Google Gemini"]

    Buyer --> Public
    Buyer --> BuyerUI
    Operator --> OperatorUI
    Admin --> AdminUI
    Public -->|Public requests| Routes
    BuyerUI -->|Protected requests| Routes
    OperatorUI -->|Protected requests| Routes
    AdminUI -->|Protected requests| Routes
    Routes -->|Check identity and permissions| Auth
    Auth <-->|Accounts and sessions| DB
    Auth <-->|OAuth| Google
    Routes -->|Booking and dashboard actions| Services
    Routes -->|Assistant questions| AI
    Services --> Models
    AI -->|Open harvest data| Models
    Models --> DB
    Services -->|Start and validate checkout| Pay
    Pay -->|Payment callback| Routes
    BuyerUI -->|Hosted checkout redirect| Pay
    AI -->|Prompt and public harvest context| Gemini
```

1. An admin creates crops and verifies farmer groups. A verified operator publishes a batch from an active crop.
2. A buyer selects a batch and enters a quantity. Express calculates the BDT total and opens hosted sandbox checkout.
3. After verifying payment, Express records it and updates the order and stock in one MongoDB transaction. If stock is gone, the valid payment is kept and the order becomes refund pending.

[Architecture](architecture.md) · [API design](api-design.md) · [Development workflow](development-workflow.md)
