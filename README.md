# NEXTR Commerce — Interactive Cat E-commerce

Repository: https://github.com/nextrsolutions-afk/commerce  
Live development preview: https://commerce.nextrsolutions.workers.dev  
Deployment target: Cloudflare Worker `commerce`  
Current source branch: `main`

## Verified current state

The latest recorded Cloudflare Workers Builds run for commit `99e7e3223fa6a0edf35d1378428ba9609038f7c1` completed successfully and deployed the Worker. The production build command runs TypeScript checks and unit tests before building.

- Cloudflare build: successful.
- Unit tests at the last verified CI run: 17 passed, 0 failed.
- TypeScript check: passed.
- Cloudflare-targeted production build: passed.
- Dependency audit at the last verified CI run: 0 reported vulnerabilities.

Re-run CI and confirm the latest Cloudflare build after every new main-branch change. A previous successful run does not verify later commits.

## Implemented storefront foundation

- Responsive storefront with illustrative sample catalogue.
- Search, category navigation, filtering and sorting.
- Product detail pages with quantity selection.
- Browser-local demo bag with quantity changes, per-item removal and illustrative subtotal.
- Saved-item / wishlist support using browser local storage on the storefront and product detail pages; category pages now use the same saved-item store.
- Non-submitting order review; no real order or payment is created.
- Interactive 2D cat face with pointer gaze, blinking, expression changes, tail movement and click reactions.
- Keyboard focus styling, reduced-motion handling and page metadata.
- Cloudflare Workers Vite integration and typed `cloudflare.config.ts`.
- GitHub Actions quality checks and Cloudflare Workers Builds deployment on pushes to `main`.

## Cat implementation status

The current cat is a lightweight CSS/React 2D face. It is not a realistic 3D animal. The repository does not yet contain a licensed GLB/glTF cat model or a Three.js-based 3D viewer. A rigged 3D model must be obtained and verified before integration; its source, license and required attribution must be recorded. The 2D guide remains the fallback until a real 3D asset is integrated and tested.

## Important commerce limitations

All catalogue items, ratings and prices are synthetic sample data. Currency is illustrative. Market, suppliers, shipping, tax, returns, warranty and payment provider remain unconfirmed. There is no production database, real inventory, customer authentication, checkout, payment processing or order workflow. Saved items and the demo bag are stored only in the current browser and are not synced across accounts or devices.

Keep real purchases disabled until the operating market, verified catalogue, policies, infrastructure and authorized business operator are established. Any regulated payment or business account must be handled by an eligible adult/legal operator.

## Cloudflare deployment

Cloudflare Workers Builds is connected to this repository's `main` branch and deploys the `commerce` Worker after pushes. GitHub Actions performs source quality checks separately. Do not add duplicate deployment workflows or commit credentials.

See [Cloudflare preview setup](docs/CLOUDFLARE-PREVIEW.md).

## Development

Node.js 22+ and npm:

- `npm ci`
- `npm run dev`
- `npm run typecheck`
- `npm test`
- `npm run build`

Keep secrets and customer/payment data out of Git. Never mark a phase complete without current test, build and deployment evidence.
