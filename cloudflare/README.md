# Prime Line Tires

Use Node 24. Workers Builds runs `node build.mjs` from this directory with SKIP_DEPENDENCY_INSTALL=true, then `npx wrangler versions upload --preview-alias git`. Promote the tested version manually. Keep the encrypted RESEND_API_KEY on the Worker. Version preview URLs cannot submit forms.

The build restores missing historical images from a pinned Git revision and validates LFS brochure downloads. Production uses primelinetiresinc.com and www. Keep /landing, /save30, /thanks and /quick-brochure reachable directly. Preserve query strings and all email DNS records.

For local checks run `npm ci`, `npm run check`, `npm run build`, `npx playwright install chromium`, then run `npm test` with ISOLATED=1. This drives mobile and desktop forms with in-memory SQLite and mocked email. Third-party requests are blocked. For a real local D1 test apply `npx wrangler d1 migrations apply DB --config cloudflare/wrangler.jsonc --local` and serve the built app on port 8799 with the same config and no secrets. Run npm test without ISOLATED.

All five forms write to the existing primelinetires-leads D1 database before returning success. Check submissions.notification for stored, failed or accepted status. Accepted means Resend accepted the request. Check Resend separately for delivery. The landing pixel counts fleets above ten trucks. The commercial page loads Universal Ads on page view. Google Ads conversions fire on successful lead forms only.

For rollback use Workers > primelinetires > Deployments > View rollout history. Restore the previous working production version with D1 and RESEND_API_KEY. Never deploy the legacy static preview.
