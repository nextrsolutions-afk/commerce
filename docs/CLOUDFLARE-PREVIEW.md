# Cloudflare Preview Deployment

The repository is configured to create or update a persistent Cloudflare Worker Preview named `commerce-main` after a successful push to `main`.

## One-time account setup

A Cloudflare account owner or authorized adult account operator must configure these GitHub Actions repository secrets:

- `CLOUDFLARE_API_TOKEN`: a Cloudflare API token authorized to deploy Workers for the target account. Keep it private; never commit it or paste it into chat.
- `CLOUDFLARE_ACCOUNT_ID`: the Cloudflare account ID that owns the Worker.

In GitHub, open **Settings → Secrets and variables → Actions → New repository secret** and add each value. The account ID is an identifier, but storing it as a secret keeps the workflow configuration simple.

The deployment step uses `npx @vinext/cloudflare previews deploy --preview-name commerce-main`. It runs only after dependency installation, type checking, tests, and the production build succeed. If the secrets are absent, CI still verifies the code and reports that preview deployment is waiting for configuration.

## What the preview contains

The current storefront is a development preview with sample catalogue data and a browser-local demo cart. It is not yet a live commerce system: real inventory, database, customer authentication, checkout, payment processing, shipping, tax, and production policies remain unconfigured. The cat guide is currently an interface prototype, not a finished 3D character.

## Verification

A successful GitHub CI run proves the source checks and build passed. A successful Cloudflare preview step must additionally return a preview URL before the preview can be called deployed. A preview deployment is not a production launch.
