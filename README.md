# VeriPulse — x402 Pay-Per-Request Gateway

VeriPulse is a standalone Next.js web gateway and x402 pay-per-request API template for accepting Stellar USDC micro-payments per HTTP request with replay and rate-limit protection.

> Derived from the Apache-2.0 licensed [Nirium](https://github.com/nirium-protocol/nirium) project (`examples/deploy-x402-vercel`), rebranded and packaged as a standalone Next.js repository.

---

## Features

- **HTTP 402 Challenge & Verification** — Wraps Next.js App Router route handlers with x402 payment protection (`lib/x402-handler.ts`).
- **Replay & Rate-Limit Guard** — Includes an in-memory x402 guard store (`lib/x402-guard-memory-store.ts`) toggleable via `GUARD_STORE`.
- **Sample Metered Route** — `GET /api/ascii` demonstrates `$0.01` USDC per-request gating on Stellar (`stellar:testnet` / `stellar:pubnet`).
- **Vercel-Ready** — Preconfigured Next.js 15 App Router + `vercel.json`.

---

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

| Variable | Description | Default |
|---|---|---|
| `PAY_TO` | Stellar `G...` recipient address for x402 settlements | — |
| `NETWORK` | Stellar network (`stellar:testnet` or `stellar:pubnet`) | `stellar:testnet` |
| `FACILITATOR_URL` | Optional x402 facilitator URL | — |
| `GUARD_STORE` | Set to `none` to disable the in-memory replay guard | enabled |

### 3. Run development server, build & smoke tests

```bash
npm run dev        # Start Next.js dev server on http://localhost:3000
npm run typecheck  # Run TypeScript check
npm run build      # Build production Next.js bundle
npm run test       # Run Node smoke tests
```

---

## License

Licensed under the [Apache License 2.0](LICENSE) — © Nirium Contributors & VeriPulse Contributors.
