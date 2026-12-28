# Cloudflare preview

Pushes to main build in /cloudflare with SKIP_DEPENDENCY_INSTALL=true.
The build command is `node build.mjs`. The upload command is
`npx wrangler versions upload --preview-alias git`.

This version is for review only. Do not promote it to production.
It has no lead database or email bindings and rejects form submissions.
The active Worker has its own form backend outside this repository.
Before launching, preserve that backend and its bindings, test delivery,
remove the preview banner and noindex header, and confirm the canonical domain.
Keep email addresses on their original domain.

The build uses the public npm registry with the original lockfile integrity
checks and recovers missing imported images from commit 8b3d3fb.
