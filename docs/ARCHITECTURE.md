# Architecture Guardrails

**Status:** Proposed; validate against the owner's master blueprint before implementation.

## System boundaries

1. **Storefront** — public, crawlable product/category content and shopping UI.
2. **Commerce domain** — authoritative server-side products, variants, pricing, stock, carts, orders, discounts and policy rules.
3. **Identity and access** — customer sessions and separately authorized staff/admin roles.
4. **Operations** — inventory and order administration, audit trail, support workflows.
5. **Assistant** — optional cat presentation and AI guidance. It is not an authority for commercial facts and must never be required to shop.
6. **External adapters** — payment, shipping, email, media and AI providers behind replaceable server-side interfaces.

## Proposed application direction

- Next.js App Router, React and TypeScript.
- Cloudflare Workers deployment target.
- Validate the current Next.js-on-Workers route (including vinext where appropriate) against the OpenNext path before choosing an adapter. A beta adapter is not a production decision without compatibility tests.
- PostgreSQL for transactional commerce data; Prisma is a candidate ORM.
- R2 and/or Cloudinary for product media, selected after checking plan limits, delivery and transformation requirements.
- Three.js / React Three Fiber / Drei for the optional 3D assistant, loaded independently from core shopping routes.

## Non-negotiable domain rules

- The server recalculates every order total from trusted product, variant, discount, tax and shipping records.
- Browser-submitted prices, stock counts, discounts, shipping costs and order status are untrusted.
- Inventory changes and order creation must be transactional and protected against duplicate submissions.
- Payment events must have verified signatures, match the expected order/amount/currency, and be idempotent.
- Never store raw card numbers or security codes.
- Staff permissions are enforced server-side for every protected operation.
- AI responses may use only approved catalogue, stock and policy data. Missing facts must be reported as unknown.
- Cart, account and order mutations initiated by an assistant require clear user confirmation.
- The store remains functional with AI, 3D, JavaScript enhancements or third-party services unavailable wherever practical.

## Performance and accessibility

- Render useful product content without waiting for the 3D scene.
- Lazy-load the assistant and provide a static fallback.
- Support keyboard operation, visible focus, semantic labels, reduced motion and touch-sized controls.
- Avoid animation that blocks reading, checkout or assistive technology.
- Use responsive images, explicit dimensions and sensible loading priorities.

## Data and privacy

- Collect only data required for the selected market and business workflow.
- Define retention, export and deletion behavior before launch.
- Never commit credentials, private customer records, production database dumps or payment data.
- Use synthetic fixtures for development and tests.

## Decisions that must wait for the blueprint or owner input

- First sales country/market, currency and language.
- Legal business operator and payment provider.
- Tax treatment, shipping regions/carriers and fees.
- Return, refund, warranty and privacy policies.
- Real catalogue, suppliers, product identifiers, compatibility data, prices and inventory.
- Database/media provider and budget.
- Final cat model, asset provenance and commercial license.
