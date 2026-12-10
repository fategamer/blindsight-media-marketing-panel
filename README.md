# Blindsight Media Marketing

A Next.js workspace for legitimate digital marketing campaign operations, customer management, service discovery, and future reseller API integrations.

## Current status

This repository starts with the responsive dashboard and service catalogue UI. Dashboard metrics are clearly illustrative preview data. Authentication, database persistence, payment processing, campaign delivery integrations, and reseller API credentials are not yet connected.

## Development

```bash
npm install
npm run dev
```

## Environment

Copy `.env.example` to `.env.local` for local development. Configure production secrets in Vercel Environment Variables. Never commit real credentials.

## Product policy

The platform is designed for legitimate advertising, creator partnerships, social media management, and opt-in audience development. It does not support fake followers, subscribers, views, likes, automated engagement, or other artificial manipulation of platform metrics.

## Planned architecture

- Next.js App Router dashboard and API
- Dedicated database and authentication for Blindsight
- Campaign and order lifecycle with audit trail
- Paystack checkout and verified webhooks
- Reseller API with hashed API keys, scopes, rate limits, and idempotency
- Provider adapters for compliant marketing delivery
- Reporting, reconciliation, and admin controls
