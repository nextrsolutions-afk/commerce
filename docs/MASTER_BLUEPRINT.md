# Interactive Cat E-commerce — Master Blueprint v1.2

**Primary source:** Owner-provided `Interactive_Cat_Ecommerce_Master_Blueprint_v1.2.pdf` (7 pages, dated 11 December 2026), uploaded in this conversation and saved in Dropbox at `/Interactive_Cat_Ecommerce_Master_Blueprint_v1.2.pdf`.  
**Working copy:** This Markdown document is a structured implementation companion; consult the PDF for the authoritative original wording.  
**Repository:** `nextrsolutions-afk/commerce`  
**Status:** Requirements baseline for implementation; not a claim that the application exists or is deployed.  
**Deployment target:** Cloudflare.

> This working document supplements the owner-provided PDF. The PDF remains the source of truth for its original scope, section ordering and wording. This Markdown companion expands implementation-oriented details while distinguishing confirmed requirements from decisions that still require owner/business input. The unrelated older AeroTech static storefront demo brief is not the governing scope for this repository.

## 1. Product vision

Build a complete, usable e-commerce platform with a realistic, interactive 3D cat assistant as a distinctive shopping guide. The cat is an optional assistant layer, not the store itself. Customers must be able to browse, search, add items, check out, and manage orders if the cat, 3D rendering, AI provider, or animation system is unavailable.

This is a real commerce application target, not merely a static screenshot or a demo checkout. Real payments, shipping, tax, fulfilment and customer accounts must only be activated after the relevant market, legal operator, providers and policies are established.

## 2. Experience principles

1. Product discovery and purchasing are the primary experience.
2. The cat is helpful, delightful and unobtrusive; it never blocks essential controls.
3. Mobile and desktop are designed intentionally, not treated as afterthoughts.
4. Every visible control has a real behavior and clear state.
5. Commercial facts come from authoritative server-side records, never from invented AI answers or browser-submitted values.
6. Performance, accessibility, security, crawlability and maintainability are release requirements.

## 3. Storefront information architecture

### Public routes and views

- Home / storefront landing page: brand introduction, featured categories, curated products, useful discovery sections and clear navigation.
- Category listing: category description, product grid, filters, sorting, pagination or progressive loading, and category-specific metadata.
- Search results: query, result count, filters, sorting, empty state and recovery suggestions.
- Product detail: images/gallery, product name, price, availability, variant selection, compatibility/specifications, description, delivery/returns information only when verified, quantity and add-to-cart.
- Cart: line items, variants, quantity editing, removal, subtotal, validated discounts where supported, and next-step checkout.
- Checkout: customer/contact and delivery details appropriate to the selected market, order review, server-calculated totals, payment handoff and clear error/retry states.
- Customer account: registration/sign-in, profile, addresses where supported, order list, order detail and account security.
- Informational pages: contact/support, shipping, returns/refunds, warranty, privacy, terms and FAQ. Publish policy pages only from approved business/legal text.
- System states: not found, unavailable product, empty search/cart, loading, validation, payment pending/failure and recoverable error states.

### Catalogue families initially discussed

These are initial catalogue directions, not proof that products or suppliers have been selected:

- Automobile accessories.
- Computer accessories.
- Books and stationery.
- Mobile accessories.
- Everyday gadgets.
- Home and utility products.

The catalogue model must allow additional families without redesigning the system. Actual SKUs, suppliers, identifiers, prices, images, descriptions, specifications, compatibility, variants and inventory must come from owner-approved data.

### Discovery capabilities

- Search across product names, descriptions, identifiers and relevant attributes.
- Category navigation and breadcrumbs.
- Filters appropriate to the category (for example brand, price range, compatibility, availability and product attributes only when those attributes exist in the data).
- Sorting by relevant supported fields such as relevance, newest or price.
- Variant selection and compatibility guidance where relevant.
- Clear unavailable/out-of-stock states.
- Related/recommended products only when based on valid catalogue relationships or transparent rules.
- Responsive product cards and image galleries with useful alt text.

## 4. 3D cat assistant

### Placement and behavior

**Desktop**
- Catalogue remains the main visual and functional focus in the left/centre.
- A reserved stage on the right hosts the cat assistant.
- The assistant stage must not reduce product cards to unusable widths or compete with primary shopping actions.

**Mobile**
- Use a responsive single-column store.
- The cat becomes compact, minimizable or floating.
- The customer can hide/minimize it, especially during cart and checkout.
- It must not cover prices, product actions, navigation, cart controls, form fields or payment actions.

### Interaction set

The planned character behavior includes:
- Subtle gaze following the pointer on desktop, without distracting motion.
- Touch-aware response on mobile.
- Natural blinking.
- Small ear, tail and paw gestures.
- Pointing toward real interface controls when contextually useful.
- Short text bubbles and a restrained typing state.
- Idle, rest, walk, greet, sit and stand states.
- Contextual guidance for search, categories, product options, cart and checkout.

Animation should be state-driven and interruptible. Do not run expensive animation loops when the assistant is hidden, off-screen or reduced-motion is enabled. Avoid movement that can cause nausea or distract from reading.

### Asset and rendering requirements

- Use a properly licensed GLB/glTF model with documented provenance and commercial-use rights.
- Optimize geometry, materials, textures and animation clips for mobile and desktop.
- Load the 3D scene lazily; never delay the first useful storefront content.
- Provide a static/2D fallback if WebGL, GPU capability, asset download or rendering fails.
- Avoid downloading the full 3D model on routes or states where the assistant is not needed.
- Respect device capability and provide a low-cost rendering mode.

### Accessibility

- Assistant controls must be keyboard accessible and have accessible names.
- Text guidance must remain available without animation.
- Provide pause/hide controls and honor `prefers-reduced-motion`.
- Do not convey essential information only through gestures, color or animation.
- Screen readers should not be flooded with repeated animation/status announcements.

## 5. AI assistant behavior and trust boundaries

The AI layer is an interface to approved store data, not a source of truth.

### Allowed grounding sources

- Published product catalogue and product attributes.
- Current server-side availability/inventory data.
- Approved store policies and FAQs.
- Customer-specific order data only after authenticated authorization and access checks.

### Prohibited behavior

The assistant must not invent or guess:
- Product prices or discounts.
- Stock or availability.
- Shipping regions, fees or delivery dates.
- Warranty, returns, refund or exchange conditions.
- Product compatibility or technical specifications.
- Order status or payment status.
- Customer account or personal order information.

If a fact is absent, stale or ambiguous, say it cannot be verified and direct the customer to the appropriate support path. Responses should distinguish verified facts from general guidance.

### Actions and confirmations

- Browsing and explanatory guidance may be read-only.
- Adding/removing items, changing quantities, applying a discount, changing an address, placing an order, cancelling an order or modifying account details are state-changing actions.
- Before a consequential action, show the exact action and relevant details and obtain explicit customer confirmation.
- The server must independently revalidate authorization, product state, price, stock and business rules. An AI confirmation is not a substitute for server validation.
- AI provider credentials remain server-side. Use a provider adapter so the model vendor can be changed without rewriting commerce logic.
- Provide timeouts, rate limits, safe fallbacks and a fully functional non-AI shopping path.

## 6. Commerce domain and administration

### Core data domains

The application will need explicit domain models for:
- Products, categories, product media and product attributes.
- Variants, option values, identifiers and compatibility attributes.
- Price/currency records and any approved discount rules.
- Inventory locations or stock records as required by the chosen operating model.
- Carts and cart items.
- Customers, sessions, addresses and roles.
- Orders, order lines, order totals and order state history.
- Payment attempts/references and verified webhook events (never raw card data).
- Shipping selections/fulfilment records after a carrier model is selected.
- Store configuration and approved policy content.
- Audit events for privileged actions.

### Customer features

- Secure account creation and sign-in, subject to selected authentication design.
- Guest checkout only if supported by the approved business workflow.
- Cart persistence appropriate to authenticated/guest sessions.
- Order confirmation and order history.
- Customer profile and address management.
- Clear transactional status messages and support path.

### Admin features

- Protected admin dashboard.
- Product create/edit/archive and product media management.
- Category management.
- Variant/specification/compatibility management.
- Price and stock management.
- Order list, order detail and permitted status transitions.
- Customer support visibility limited by role and purpose.
- Store settings and approved policy content.
- Role and permission management.
- Audit trail for sensitive or privileged changes.
- Import/export tools only with validation, authorization and safe handling.

All admin authorization must be enforced on the server for every protected operation; hiding a button in the UI is not security.

## 7. Proposed technical architecture

These are the v1.2 proposed choices, to be validated by small compatibility and operational tests before production commitment.

### Application

- Next.js App Router.
- React and TypeScript.
- Server-render public product/category content for crawlability and initial performance.
- Client components only where interaction requires them.
- Keep the commerce domain independent from the visual cat/AI layer.

### Cloudflare deployment

- Target Cloudflare Workers for the full application runtime rather than assuming a static-only Pages deployment.
- Prior v1.2 research considered Cloudflare's Next.js-on-Workers path, including the then-current `vinext` option, and OpenNext as an alternative.
- Treat beta tooling as experimental until the actual app passes build, routing, caching, image, database and deployment-preview tests.
- Do not claim a deployment or production compatibility before a real preview has been built and tested.

### Database and data access

- Managed PostgreSQL is the proposed transactional database.
- Prisma is the proposed ORM/schema layer.
- Cloudflare Hyperdrive was included in the v1.2 architecture research as a possible connection path between Workers and PostgreSQL.
- Validate database provider, region, connection pooling, migrations, backups, restore procedure, limits and costs before selection.
- Use migrations and synthetic seed data; never commit production records or database dumps.

### Media and bot protection

- Cloudflare R2 was considered for object storage.
- Evaluate R2 against Cloudinary for product images, transformations, delivery, caching, upload workflow, plan limits and cost.
- Cloudflare Turnstile was considered for abuse/bot mitigation on suitable public forms and sensitive flows.
- Keep media provider and bot-protection integration replaceable where practical.

### 3D and AI

- Three.js with React Three Fiber and Drei is the proposed 3D stack.
- AI provider access must be server-side through an adapter and grounded retrieval/service layer.
- Do not bundle secret keys in browser JavaScript or public environment variables.

## 8. Security, privacy and commerce integrity

- Validate all input on the server using explicit schemas.
- Treat all browser-submitted price, discount, tax, shipping, stock, role and order-state values as untrusted.
- Recalculate totals on the server from authoritative records.
- Use database transactions and appropriate locking/consistency controls for inventory and order creation.
- Protect against duplicate order/payment submissions with idempotency.
- Verify payment webhook signatures and match provider event, order identifier, amount and currency before changing order state.
- Store provider references and payment state only as needed; never store raw card numbers or security codes.
- Use secure, HTTP-only, same-site cookies where applicable; protect sessions and sensitive routes.
- Apply role-based authorization, least privilege, rate limiting and audit logging.
- Protect against CSRF, XSS, injection, broken access control, SSRF and insecure file uploads as applicable.
- Keep secrets in deployment secret storage, never in Git or client bundles.
- Collect only necessary personal data; define access, retention, export and deletion workflows.
- Use synthetic data in development and tests.
- Establish backup, restore and incident-response procedures before launch.

## 9. SEO, GEO and AEO

### Technical SEO

- Server-render indexable product and category content.
- Use descriptive, stable URLs and normal crawlable internal links.
- Unique page titles and meta descriptions.
- Canonical URLs and intentional pagination/indexing rules.
- XML sitemap and accurate robots rules.
- Breadcrumb navigation and structured data where eligible.
- Product structured data only from verified product, price, currency and availability records.
- Correct image alt text, responsive image sizing and social sharing metadata.
- Avoid duplicate, thin or misleading pages and avoid exposing private/account/cart routes to indexing.

### GEO/AEO content quality

- Write clear factual product descriptions, specifications, comparisons and FAQs based on approved source data.
- Make policies and contact/support information easy to find.
- Keep important facts consistent across page text and structured data.
- Cite or identify authoritative sources for technical claims where needed.
- Do not promise rankings, rich-result eligibility, AI citations or visibility in any answer engine.

## 10. Performance and resilience

- Product content and navigation must render before the cat 3D scene.
- Lazy-load 3D, below-the-fold images and non-critical modules.
- Use responsive image formats/sizes and stable aspect ratios to reduce layout shift.
- Keep bundles small; avoid unnecessary dependencies and animation loops.
- Use caching deliberately without serving stale prices or inventory as authoritative checkout data.
- Provide loading, empty, error, retry and offline/degraded states.
- The store must remain usable if the AI service, 3D model, media transformation service or analytics fails.
- Test on low-powered mobile devices and constrained networks.
- Monitor real user performance and server errors after launch.

## 11. Accessibility and responsive quality

- Semantic HTML and logical heading structure.
- Keyboard-operable navigation, dialogs, forms, filters and assistant controls.
- Visible focus states and appropriate labels/instructions.
- Sufficient text and interface contrast.
- Accessible validation and error announcements.
- Reduced-motion support and pause/hide controls for animation.
- Touch-friendly controls and no horizontal overflow at common mobile widths.
- Do not rely on hover-only behavior.
- Verify the checkout flow with keyboard and screen-reader-oriented checks.

## 12. Verification and quality gates

No feature is complete merely because its UI exists.

### Automated checks

- Formatting/linting and TypeScript checks.
- Unit tests for domain calculations and validation.
- Integration tests for database-backed cart/order/inventory behavior.
- Authorization tests for customer/admin boundaries.
- Tests for price tampering, stock changes, duplicate requests and idempotency.
- Payment webhook signature and mismatch tests using provider sandbox fixtures.
- End-to-end tests for browse → product → cart → checkout flow.
- SEO metadata/structured-data validation.
- Accessibility checks and responsive viewport coverage.
- Production build and Cloudflare preview smoke tests.

### Manual checks

- Mobile and desktop visual review.
- Keyboard-only navigation.
- Reduced-motion behavior.
- 3D fallback when WebGL/model load fails.
- AI unavailable/timeout behavior.
- Product unavailable/out-of-stock flow.
- Checkout validation and payment failure/retry flow.
- No obscured prices, buttons, cart controls or checkout fields.
- No broken links, dead buttons, console errors or horizontal overflow.

Record test commands, outcomes and known defects in the repository. Never claim a check passed unless it was actually run.

## 13. Delivery roadmap

1. **Source alignment:** use the owner-provided v1.2 PDF as the single planning baseline, reconcile later owner-provided changes and record unresolved business decisions.
2. **Foundation:** app framework, TypeScript, design tokens, responsive shell, lint/typecheck/test/build scripts and CI.
3. **Catalogue:** schema, approved sample fixtures, home/category/search/product routes, filters, metadata and product media.
4. **Commerce core:** database migrations, cart, pricing, inventory, order creation, customer identity and admin roles.
5. **Payments/fulfilment:** integrate only after market, legal operator, eligible account, provider, tax and shipping rules are verified.
6. **Cat experience:** licensed model, optimized 3D stage, interactions, accessibility, mobile behavior and fallback.
7. **Grounded AI:** retrieval from approved catalogue/inventory/policy records, confirmation gates and provider failure handling.
8. **Launch readiness:** security/privacy/accessibility/SEO/performance/backup review, production monitoring and real operational sign-off.

Each stage requires evidence (tests, build, preview or documented approval) before it is marked complete.

## 14. Decisions still requiring verified owner/business input

Do not invent these values or silently hard-code assumptions:

- First sales country/market and legal business operator.
- Store name, domain, brand identity and supported language(s).
- Currency and pricing/tax treatment.
- Payment provider and legitimate account ownership/eligibility.
- Shipping destinations, carrier(s), delivery promises and fees.
- Returns, refunds, exchanges, warranties and customer support policies.
- Supplier relationships and real product catalogue, identifiers, prices, media and stock.
- Database/media provider selection, budget and expected traffic.
- Final 3D cat model, visual design and commercial asset license.
- AI provider/model, operating limits and data-processing terms.

Where an account or provider requires an adult or legally authorized business operator, that person must manage the account legitimately; do not bypass eligibility or identity checks.

## 15. Source and status integrity

- The authoritative source is the owner-provided seven-page PDF `Interactive_Cat_Ecommerce_Master_Blueprint_v1.2.pdf`, dated 11 December 2026.
- The PDF was uploaded to Dropbox at `/Interactive_Cat_Ecommerce_Master_Blueprint_v1.2.pdf` on 11 December 2026.
- This Markdown file is an implementation-oriented companion, not a byte-for-byte transcription of the PDF. Where wording or scope differs, follow the PDF unless the owner explicitly approves a change.
- The older AeroTech prompt-pack describes a static frontend demo with simulated checkout and is not the governing scope for this full commerce project.
- Current repository implementation status must be recorded in README and delivery notes; this blueprint does not assert that any app feature, provider or deployment has been implemented.
