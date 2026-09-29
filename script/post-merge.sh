#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")/.."

# Reconcile dependencies with the merged lockfile, then verify the build.
npm ci --no-audit --no-fund
npm run build