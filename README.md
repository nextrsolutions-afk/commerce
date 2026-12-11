# NEXTR Commerce — Interactive Cat E-commerce

Repository: https://github.com/nextrsolutions-afk/commerce  
Status: Interactive 2D cat guide enhanced; CI and Cloudflare preview deployment job updated. Latest commits still require fresh CI verification.  
Last verified CI commit: `eaba380aeac12346e436ada029d1a9304e1f9ab0`  
Verified CI: https://github.com/nextrsolutions-afk/commerce/actions/runs/48725190422  
Deployment target: Cloudflare Workers Preview

## Project goal
Build a responsive commerce platform with an optional interactive cat shopping guide. The cat must never block browsing, accessibility, the bag, or checkout.

## Current storefront foundation
- Responsive storefront and sample catalogue.
- Search, category filtering and sorting.
- Product detail routes.
- Browser-local demo bag with quantity controls, per-item removal, clear-all control and illustrative subtotal.
- Saved-items list with save/unsave controls on product cards and product detail pages; saved-only filtering and browser-local persistence.
- Non-submitting order review; no real order or payment is created.
- Interactive 2D cat face with pointer gaze, blinking, expression changes, tail sway and click reactions; shared between storefront and product detail pages. No rigged 3D cat or live AI provider is connected.
- Metadata, visible keyboard focus and reduced-motion support.
- Cloudflare Workers Vite plugin v2 and typed `cloudflare.config.ts`.
- CI typecheck, unit tests, production build and dependency audit.

## Latest verified CI
Run: https://github.com/nextrsolutions-afk/commerce/actions/runs/48725190422
- TypeScript typecheck: passed.
- Unit tests: 16 passed, 0 failed.
- Cloudflare-targeted production build: passed.
- Production dependency audit: 0 reported vulnerabilities.
- Cloudflare preview deployment: skipped because `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` are not configured.

The workflow refreshes the npm lockfile, installs from it with `npm ci`, runs blocking full and production dependency audits, then commits the verified lockfile. The latest successful run includes all these steps. The last recorded successful CI run predates the newest interactive-cat commits. Do not treat those newer commits as verified until a new workflow run passes.

## Cloudflare preview
The GitHub Actions workflow now includes a separate preview-deployment job after quality checks. It attempts a named preview on pushes to `main` once the authorized Cloudflare account operator adds these repository secrets:
- `CLOUDFLARE_API_TOKEN`
- `CLOUDFLARE_ACCOUNT_ID`

Add them in GitHub **Settings → Secrets and variables → Actions**. Do not commit credentials or share the API token in chat. The workflow supports manual execution: after saving both secrets, open [Commerce CI](https://github.com/nextrsolutions-afk/commerce/actions/workflows/ci.yml), select **Run workflow** on `main`, and wait for the preview URL in the deployment step. It also runs on pushes to `main`. The workflow runs:

```bash
npx @vinext/cloudflare previews deploy --preview-name commerce-main
```

A successful CI build alone is not a deployment. The preview is considered deployed only after the Cloudflare step returns a preview URL. See [Cloudflare preview setup](docs/CLOUDFLARE-PREVIEW.md).

## Important limitations
All catalogue items, ratings and prices are synthetic sample data. Currency is illustrative. Market, suppliers, shipping, tax, returns, warranty and payment provider remain unconfirmed. There is no production database, real inventory, customer authentication, checkout, payment processing, or order workflow. The cat is not a finished 3D character and is not connected to a live AI service. Saved items are stored only in the current browser and are not synced across accounts or devices. Keep real purchases disabled until the business requirements and authorized adult operator are in place.

## Project records
Dropbox workspace: `/NEXTR-Commerce/`
- `00-Blueprint-and-Requirements`
- `01-Development-Logs`
- `02-Design-and-Assets`
- `03-Source-Code-Records`
- `04-Testing-and-QA`
- `05-Deployment-and-Operations`
- `06-Research-and-Decisions`

The reconstructed master requirements baseline is in `docs/MASTER_BLUEPRINT.md` and the Dropbox Paper master blueprint. Verification history is recorded in Dropbox at `/NEXTR-Commerce/04-Testing-and-QA/2026-12-11 Phase 01 CI Verification Report.paper`.

## Development
Node.js 22+ and npm:
- `npm ci`
- `npm run dev`
- `npm run typecheck`
- `npm test`
- `npm run build`

Keep secrets and customer/payment data out of Git and Dropbox. Never mark a phase complete without runtime evidence.
