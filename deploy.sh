#!/usr/bin/env bash
# One-command deploy for the workforce portal (production, Hostinger).
#
# Run from the server clone (the app root OUTSIDE public_html):
#   bash deploy.sh
#
# What it does, in the same order as the scholarship app's deploy.sh:
#   1. Pulls the latest main (fast-forward only).
#   2. Runs composer install ONLY if composer.lock changed in the pull.
#   3. Runs pending migrations (never migrate:fresh).
#   4. Clears and rebuilds the config/view/event caches, which is also
#      what makes a new app version show. route:cache is NEVER run:
#      the route table has 18 closure routes (the Inertia page routes),
#      which Laravel cannot cache.
#   5. Verifies the frontend build is present, then syncs
#      public/ into the web root (public_html/workforce), EXCEPT index.php
#      (the server keeps its own hand-adjusted copy) and storage (a
#      symlink that cannot resolve there). The build folder is synced
#      with --delete so stale hashed assets do not pile up; the rest
#      is copied over.
#
# The frontend is NEVER built on this server (it has no npm). The build
# output is NOT tracked in this repo (public/build is gitignored), so a
# frontend change needs one extra step before deploying: build locally
# and force-add the build, then push:
#   npm run build && git add -f public/build && git commit -m "..." && git push
# The pull in step 1 then delivers it, and this script syncs it.
#
# Overrides, if the server differs:
#   PHP_BIN   PHP binary to use (default /opt/alt/php83/usr/bin/php,
#             this server's PHP 8.3; the plain `php` on the account
#             is a different version and is not the app's runtime)
#   WEB_ROOT  Path to the web root (default ../public_html/workforce)
set -euo pipefail

cd "$(dirname "$0")"

PHP_BIN="${PHP_BIN:-/opt/alt/php83/usr/bin/php}"
WEB_ROOT="${WEB_ROOT:-../public_html/workforce}"

if [ ! -d "$WEB_ROOT" ]; then
    echo "Web root not found: $WEB_ROOT" >&2
    echo "Set WEB_ROOT to the workforce.yakapsaedukasyon.com doc root and run again." >&2
    exit 1
fi

BEFORE="$(git rev-parse HEAD)"

echo "==> Pulling latest main"
git pull --ff-only

if git diff --name-only "$BEFORE" HEAD | grep -qx 'composer.lock'; then
    echo "==> composer.lock changed: installing dependencies"
    "$PHP_BIN" "$(command -v composer)" install --no-dev --optimize-autoloader
fi

echo "==> Running migrations (only pending ones apply)"
"$PHP_BIN" artisan migrate --force

echo "==> Refreshing caches"
"$PHP_BIN" artisan optimize:clear
"$PHP_BIN" artisan config:cache
"$PHP_BIN" artisan view:cache
"$PHP_BIN" artisan event:cache

echo "==> Checking the frontend build"
if [ ! -f public/build/manifest.json ]; then
    echo "public/build/manifest.json is missing: the frontend build is not in the repo." >&2
    echo "Build it locally and force-add it (public/build is gitignored), then push and deploy again:" >&2
    echo "  npm run build && git add -f public/build && git commit -m \"...\" && git push" >&2
    exit 1
fi

echo "==> Syncing the build into the web root"
rsync -a --delete public/build/ "$WEB_ROOT/build/"

echo "==> Syncing the remaining public assets"
rsync -a --exclude 'index.php' --exclude 'storage' --exclude 'build' public/ "$WEB_ROOT/"

echo "==> Deploy done: $(git rev-parse --short HEAD)"
