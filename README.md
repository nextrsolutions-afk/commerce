# NEXTR Commerce — Interactive Cat E-commerce

Repository: nextrsolutions-afk/commerce  
Status: Phase 1 verified; Phase 2 product detail and Cloudflare deployment configuration in progress  
Last updated: 2026-12-11  
Deployment target: Cloudflare Workers (runtime preview not yet completed)

## Project goal
Build a complete, responsive e-commerce platform with a distinctive, realistic interactive 3D cat assistant. The cat is an optional shopping guide, not a requirement for browsing or purchasing.

## Phase 1 — Verified application foundation
- Pages Router-compatible React application using vinext 1.4.8 and Vite 8.4.2.
- Cloudflare Vite plugin configured for the initial Workers compatibility trial.
- Responsive storefront with category navigation, text search, category filters and sorting.
- Six synthetic catalogue fixtures with clearly labelled demo prices and ratings.
- Demo bag with quantity controls and illustrative subtotal.
- Non-submitting order review; no order or payment is created.
- Optional cat-guide UI preview; no 3D model or live AI provider is connected.
- Product detail routes for every sample catalogue item.
- Demo bag persistence in the current browser using validated product IDs and quantities.
- Cloudflare Vite plugin v2 configuration and typed `cloudflare.config.ts` deployment source.
- Metadata, visible keyboard focus, and reduced-motion support.
- Catalogue unit tests.
- Pinned direct dependency versions and committed package-lock.json.
- CI uses npm ci, TypeScript, unit tests, production build and production dependency audit.

## Latest verified CI (Phase 1)
Run: https://github.com/nextrsolutions-afk/commerce/actions/runs/48721392200

The latest Cloudflare config and dependency additions are not covered by that earlier run; a fresh CI run is required before considering Phase 2 verified.

## Current Phase 2 work
- Product detail pages and saved demo bag exist in source.
- Cloudflare config is being aligned with the current vinext + Cloudflare Vite plugin v2 workflow.
- Cloudflare preview/deployment requires an authorized Cloudflare account session or API token; no credentials are stored in the repository.

## Latest verified CI
Run: https://github.com/nextrsolutions-afk/commerce/actions/runs/48721392200
- Locked dependency install: passed.
- TypeScript: passed.
- Unit tests: 4 passed, 0 failed.
- Production build: passed.
- npm install audit: 0 vulnerabilities.
- Production dependency audit: 0 vulnerabilities.

The fflate transitive dependency is pinned to the patched 0.7.5 release through npm overrides. Non-fatal upstream warnings remain (vinext dynamic import and Node deprecation warnings); they did not fail the build.

## Important limitations
Sample products, ratings and prices are not real listings or inventory. Currency is illustrative only. Market, suppliers, shipping, tax, returns, warranty and payment provider remain unconfirmed. No customer accounts, database, real checkout, order processing, inventory or admin dashboard exists yet. The cat is not a 3D model and the guide is not connected to an AI provider. A successful bundle build does not prove a live Cloudflare runtime deployment. No preview or production deployment has been completed.

## Cloudflare technical direction
Cloudflare recommends vinext for new Next.js applications on Workers and notes that vinext is beta. This repository uses it as a compatibility trial, not a proven production decision. Production adoption requires runtime preview testing.
- https://developers.cloudflare.com/workers/framework-guides/web-apps/nextjs/
- https://www.npmjs.com/package/vinext

## Dropbox records
Workspace: /NEXTR-Commerce/
- 00-Blueprint-and-Requirements
- 01-Development-Logs
- 02-Design-and-Assets
- 03-Source-Code-Records
- 04-Testing-and-QA
- 05-Deployment-and-Operations
- 06-Research-and-Decisions

The authoritative owner-provided PDF remains preserved at Dropbox root: /Interactive_Cat_Ecommerce_Master_Blueprint_v1.2.pdf. The Markdown companion is docs/MASTER_BLUEPRINT.md.

## Development
Node.js 22+ and npm 10.9.9:
- npm ci
- npm run dev
- npm run typecheck
- npm test
- npm run build

Keep secrets and customer/payment data out of Git and Dropbox. Never mark a phase complete without evidence.


## Cloudflare runtime compatibility
The storefront uses vinext Pages Router with Cloudflare Workers' Vite plugin. This avoids the App Router RSC build path while the current RSC/Cloudflare build incompatibility is unresolved. The Cloudflare Worker config remains in `cloudflare.config.ts`. This configuration still requires a fresh CI build and an authenticated Cloudflare preview before deployment is considered verified.
