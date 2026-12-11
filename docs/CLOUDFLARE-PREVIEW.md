# Cloudflare Preview Deployment

Cloudflare Workers Builds is connected directly to `nextrsolutions-afk/commerce`, branch `main`, and deploys the `commerce` Worker after each main-branch push. GitHub Actions runs the repository quality checks separately. Cloudflare Previews are enabled for non-main branches.

## One-time account setup

The connected Cloudflare Git integration and Workers Build token are already configured for this Worker. Do not add a second GitHub Actions deployment token unless the deployment architecture is intentionally changed.

- `CLOUDFLARE_API_TOKEN`: a Cloudflare API token authorized to deploy Workers for the target account. Keep it private; never commit it or paste it into chat.
- `CLOUDFLARE_ACCOUNT_ID`: the Cloudflare account ID that owns the Worker.



## Run the preview

After both secrets are saved:
1. Open [Commerce CI](https://github.com/nextrsolutions-afk/commerce/actions/workflows/ci.yml).
2. Select **Run workflow**, choose branch `main`, and start it.
3. Wait for dependency installation, audits, typecheck, tests and production build.
4. Open the `Deploy Cloudflare preview` step and copy the Preview URL printed by Cloudflare.

After a successful push to `main`, the deployment job runs:

```bash
npx @vinext/cloudflare previews deploy --preview-name commerce-main
```

The deployment command creates a Worker Preview and prints its URL. It requires Cloudflare authentication and `cloudflare.config.ts`.

## What the preview contains

The current storefront is a development preview with sample catalogue data and a browser-local demo cart. It is not yet a live commerce system: real inventory, database, customer authentication, checkout, payment processing, shipping, tax, and production policies remain unconfigured. The cat currently has an interactive 2D face with gaze, blink, expression and tail effects; it is not a rigged 3D character.

## Verification

A successful GitHub CI run proves the source checks and build passed. A successful Cloudflare Workers Builds run and deployment record are required to confirm deployment. The current Worker is a development storefront preview, not a production commerce launch.
