# Commerce — Interactive Cat E-commerce

**Repository:** nextrsolutions-afk/commerce  
**Status:** Recovered v1.2 requirements baseline stored in GitHub and Dropbox; application implementation pending  
**Last updated:** 2026-12-11  
**Deployment target:** Cloudflare

## Project goal

Build a complete, responsive e-commerce platform with a distinctive, realistic interactive 3D cat assistant. The cat is a shopping guide layered onto the store; it is not the store's primary navigation or a requirement for completing purchases.

The store must remain fully usable if the 3D scene or AI assistant fails, is disabled, or is unavailable.

## Confirmed product experience

- Premium desktop storefront with the catalogue as the main focus and a reserved assistant stage.
- Responsive mobile storefront; the cat assistant can be compact, minimized, or hidden during checkout.
- Cat assistant interactions may include subtle gaze tracking, blinking, ear/tail/paw gestures, pointing to real controls, short text bubbles, and idle/rest/walk/greet states.
- No voice requirement has been confirmed.
- The assistant must not obscure prices, product links, search, cart, or checkout.
- Essential shopping actions must work without hover, 3D, or AI.

## Planned commerce capabilities

- Storefront, category pages, product detail pages, crawlable product links.
- Search, filters, sorting, product variants and compatibility information where applicable.
- Cart, checkout, customer accounts, order history and inventory.
- Admin tools for products, categories, images, stock, orders, store settings and access roles.
- Payment integration only after a suitable provider and legitimate account operator are confirmed.
- No real product, price, stock, shipping, warranty, review, or policy claims until supplied or verified.

## Technical direction (subject to validation)

- Application: Next.js App Router + React + TypeScript.
- Cloud deployment: Cloudflare Workers.
- Next.js-on-Workers adapter: evaluate Cloudflare's current recommended option (including vinext where appropriate) against OpenNext; do not commit to a beta adapter for production without compatibility and build tests.
- Database: managed PostgreSQL with Prisma, after provider, region, pricing, backups and connection strategy are checked.
- Media: evaluate Cloudflare R2 and/or Cloudinary based on storage, delivery, transformation needs and actual plan limits.
- 3D: Three.js / React Three Fiber / Drei, with an optimized, properly licensed GLB/glTF model.
- AI: provider-independent server-side adapter grounded in approved catalogue, inventory and policy data. The assistant must not invent commercial facts; actions that change cart, account or order require explicit user confirmation.

These are planning choices, not proof that services have been provisioned or that deployment is complete.

## SEO, accessibility, security and performance

- Render product and category content in crawlable pages with normal internal links.
- Plan unique metadata, canonical URLs, sitemap, robots rules, product structured data and breadcrumb structured data.
- GEO/AEO work will follow factual, useful, accessible content; no ranking or AI citation is guaranteed.
- Use semantic HTML, keyboard access, visible focus, screen-reader labels, sufficient contrast and reduced-motion support.
- Keep secrets server-side; validate prices, stock, discounts and orders on the server.
- Verify payment webhooks, signatures, amounts, currency and order identifiers; process events idempotently.
- Minimize personal data and define retention and deletion rules.
- Lazy-load and optimize the cat scene; do not delay the first useful product content.

## Required project workflow

1. Read this README before every development session.
2. Update this README after each meaningful task with completed work, evidence, open work, known defects and the next exact task.
3. Keep the README, detailed blueprint and implementation aligned. Record material scope or architecture changes.
4. Do not claim a feature is complete without relevant test/build evidence.
5. Do not claim a production deployment or payment integration unless it has actually been performed and verified.
6. Keep credentials, API keys, customer data and payment data out of Git.

## Pending decisions and source material

- The owner-provided, seven-page `Interactive_Cat_Ecommerce_Master_Blueprint_v1.2.pdf` is the authoritative planning source. It is saved in Dropbox at `/Interactive_Cat_Ecommerce_Master_Blueprint_v1.2.pdf`.
- `docs/MASTER_BLUEPRINT.md` is the implementation-oriented Markdown companion. If any wording differs, the source PDF takes precedence.
- Initial target market/country is not confirmed. This affects currency, payments, tax, shipping and legal requirements.
- Store name/domain, language(s), currency, actual suppliers/catalogue, product data, prices and stock are not confirmed.
- Shipping regions, carrier, fees, returns/refunds/warranty terms and support details are not confirmed.
- Payment provider and legitimate business/account operator are not confirmed.
- Hosting/database budget and expected traffic are not confirmed.
- 3D cat model source, license and final visual design are not confirmed.

Do not invent these details. Ask for or verify them before implementation depends on them.

## Repository foundation added

- `.gitignore`: excludes dependencies, build output, local environment files, keys, logs and test artifacts.
- `docs/ARCHITECTURE.md`: records system boundaries, proposed stack, security/domain rules, accessibility/performance guardrails and decisions that must not be guessed.
- `docs/DELIVERY-PLAN.md`: defines staged implementation and evidence required to call each stage complete.
- `docs/MASTER_BLUEPRINT.md`: implementation-oriented companion to the owner-provided v1.2 PDF, covering storefront, commerce, 3D cat, grounded AI, Cloudflare architecture, security, SEO/GEO/AEO, accessibility, testing and delivery.

## Current verification record

- Repository access verified: public repository `nextrsolutions-afk/commerce`, default branch `main`, with push/admin permissions.
- Initial repository tree contained only this README.
- The foundation files and recovered master blueprint are committed.
- No application code, database, payment provider or Cloudflare deployment has been created yet.
- No build/test result is claimed: there is not yet an application package to build or test.
- The owner uploaded the original v1.2 PDF in this conversation; Dropbox upload completed successfully at `/Interactive_Cat_Ecommerce_Master_Blueprint_v1.2.pdf` (45,162 bytes; modified 2026-12-11T05:19:40Z).
- `docs/MASTER_BLUEPRINT.md` is the working Markdown companion, not a byte-for-byte copy of the PDF. The PDF is authoritative.

## Next exact task

Translate the authoritative PDF's Phase 1 requirements into a working app foundation and CI checks; validate Cloudflare Workers compatibility before selecting the adapter. Do not invent business, payment or policy details.
