# Cloudflare Preview Deployment

The repository is configured to create or update a persistent Cloudflare Worker Preview named `commerce-main` after a successful push to `main`, or when the workflow is manually run on `main`.

## One-time account setup

An authorized Cloudflare account operator must configure these GitHub Actions repository secrets:

- `CLOUDFLARE_API_TOKEN`: a Cloudflare API token authorized to deploy Workers for the target account. Keep it private; never commit it or paste it into chat.
- `CLOUDFLARE_ACCOUNT_ID`: the Cloudflare account ID that owns the Worker.

In GitHub, open **Settings → Secrets and variables → Actions → New repository secret** and add each value.

## Run the preview

After both secrets are saved:
1. Open [Commerce CI](https://github.com/nextrsolutions-afk/commerce/actions/workflows/ci.yml).
2. Select **Run workflow**, choose branch `main`, and start it.
3. Wait for dependency installation, audits, typecheck, tests and production build.
4. Open the `Deploy Cloudflare preview` step and copy the Preview URL printed by Cloudflare.

The same workflow also attempts preview deployment after a successful push to `main`. It runs:

```bash
npx @vinext/cloudflare previews deploy --preview-name commerce-main
```

The deployment command creates a Worker Preview and prints its URL. It requires Cloudflare authentication and `cloudflare.config.ts`.

## What the preview contains

The current storefront is a development preview with sample catalogue data and a browser-local demo cart. It is not yet a live commerce system: real inventory, database, customer authentication, checkout, payment processing, shipping, tax, and production policies remain unconfigured. The cat guide is currently an interface prototype, not a finished 3D character.

## Verification

A successful GitHub CI run proves the source checks and build passed. A successful Cloudflare preview step must additionally return a preview URL before the preview can be called deployed. A preview deployment is not a production launch.
