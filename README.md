# AVSO Fusion website

The static website for [AVSO Fusion](https://fusion.avsoftwareops.com/). This repository contains only the project site. The launcher, games and runtime packages are separate.

Use Node 24 and Google Chrome. Run `npm ci --ignore-scripts`, `npm run build` and `npm test`. Preview the generated dist directory with a local static server. The checked-in art is ready for use. Run art.ts and share.ts with Node only to regenerate artwork.

GitHub Actions checks layout, navigation, filtering and accessibility, then dry-runs Wrangler. Production uses Cloudflare Workers Static Assets. A maintainer can deploy the reviewed build with `node_modules/.bin/wrangler deploy`. For continuous deployment, configure a restricted deployment token as the Actions secret CLOUDFLARE_API_TOKEN and set CLOUDFLARE_ACCOUNT_ID as an Actions variable last. Only main deploys. Never include credentials in a pull request.

Please report website issues without private logs or account details. Include the affected page and browser. Keep changes accessible without tracking. Publication grants no separate licence for AVSO branding, screenshots, software or third-party marks. A source licence is pending review.

For Cloudflare-managed deployments instead of a GitHub deployment secret, connect only this repository in the existing Worker's Settings → Builds. Use main, repository root, Node 24, `npm run build` and `npx wrangler deploy`. Disable non-production builds. Leave CLOUDFLARE_ACCOUNT_ID unset in GitHub and set the repository variable WORKERS_BUILDS to enabled after connecting. Actions will check the deployed commit, homepage, privacy notice and framing policy without any Cloudflare credentials. A manual local build identifies itself as local. Never run both deployment methods together.
