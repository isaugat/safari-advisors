#!/usr/bin/env bash
# Builds deploy/<address>.zip, ready to extract on Linux (x64) cPanel hosting.
# Usage: npm run package -- https://staging.example.com
set -euo pipefail
cd "$(dirname "$0")/.."
[[ "${1:-}" =~ ^https://[^/]+$ ]] || { echo "Usage: npm run package -- https://your-address (no slash at the end)"; exit 1; }

NEXT_PUBLIC_SITE_URL="$1" npx next build
app=.next/standalone
cp -R public "$app/public"
cp -R .next/static "$app/.next/static"

# The image library has one build per operating system: swap this computer's for the server's.
version=$(node -p "JSON.parse(require('fs').readFileSync('node_modules/sharp/package.json')).version")
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
npm install --prefix "$tmp" --no-audit --no-fund --silent --os=linux --cpu=x64 --libc=glibc "sharp@$version"
rm -rf "$app"/node_modules/@img/sharp-*
cp -R "$tmp"/node_modules/@img/sharp-*linux-x64 "$app/node_modules/@img/"

# Keys belong in cPanel, never in the package.
if find "$app" -name ".env*" | grep -q .; then echo "Stopped: the package contains an .env file"; exit 1; fi

mkdir -p deploy
zip="deploy/${1#https://}.zip" # named after the site, so staging and live can't be mixed up
rm -f "$zip"
(cd "$app" && zip -qr "../../$zip" .)
echo "Ready: $zip"
