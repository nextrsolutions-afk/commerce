# NEXTR Commerce — Interactive Cat E-commerce

Repository: nextrsolutions-afk/commerce  
Status: Phase 1 source committed; CI verification pending  
Last updated: 2026-12-11  
Deployment target: Cloudflare Workers

## Project goal
Build a complete, responsive e-commerce platform with a distinctive, realistic interactive 3D cat assistant. The cat is an optional shopping guide, not a requirement for shopping.

## Current application foundation
- App Router-compatible React app using vinext/Vite as an initial Cloudflare Workers compatibility trial.
- Responsive storefront with search, category filters and sorting.
- Clearly labelled synthetic sample catalogue and illustrative prices.
- Demo bag with quantity controls and subtotal calculation.
- Non-submitting demo order review; no payment or real order is created.
- Lightweight cat-guide UI preview; licensed 3D character not yet integrated.
- Metadata, keyboard focus and reduced-motion styles.
- Unit tests for search, filtering, sorting and subtotal.
- GitHub Actions CI for typecheck, tests and production build.

## Important limitations
Sample products, ratings and prices are not real listings or stock. Market, currency, suppliers, shipping, tax, return policy and payment provider remain unconfirmed. No customer accounts, database, real checkout, order processing, inventory or admin dashboard exists yet. The cat is not a 3D model and the guide is not connected to an AI provider. No Cloudflare preview or production deployment has been completed. CI has been configured but its first run must be inspected; no passing result is claimed.

## Cloudflare technical direction
Cloudflare recommends vinext for new Next.js applications on Workers and notes that vinext is beta. This repository uses it as an initial compatibility trial, not as a proven production decision.
- https://developers.cloudflare.com/workers/framework-guides/web-apps/nextjs/
- https://www.npmjs.com/package/vinext

## Dropbox records
Workspace: /NEXTR-Commerce/
00-Blueprint-and-Requirements
01-Development-Logs
02-Design-and-Assets
03-Source-Code-Records
04-Testing-and-QA
05-Deployment-and-Operations
06-Research-and-Decisions

The authoritative owner-provided PDF remains preserved at Dropbox root: /Interactive_Cat_Ecommerce_Master_Blueprint_v1.2.pdf. The Markdown companion is docs/MASTER_BLUEPRINT.md.

## Development
Node.js 22+; npm install; npm run dev; npm run typecheck; npm test; npm run build.

Keep secrets and customer/payment data out of Git and Dropbox. Never mark work complete without evidence.
