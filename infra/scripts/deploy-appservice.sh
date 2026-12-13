#!/usr/bin/env bash
# Build the app and zip-deploy .next/standalone to App Service.
# Requires: TF_VAR_server_actions_key (same value Terraform used), az login.
#
# The build runs in a temporary copy with a flat (hoisted) node_modules.
# pnpm's default symlinked layout does not survive App Service's zip
# extraction (symlinks become text files and `next` fails to load).
set -euo pipefail
cd "$(dirname "$0")/../.."
ROOT=$(pwd)

: "${TF_VAR_server_actions_key:?export TF_VAR_server_actions_key first}"
RG=$(terraform -chdir=infra output -raw resource_group)
APP=$(terraform -chdir=infra output -raw app_service_name)

WORK=$(mktemp -d)
trap 'rm -rf "$WORK"' EXIT
rsync -a --exclude=node_modules --exclude=.next --exclude=infra --exclude=.git \
  --exclude=.claude --exclude=.agents ./ "$WORK/"

(
  cd "$WORK"
  printf '\nnodeLinker: hoisted\n' >> pnpm-workspace.yaml
  pnpm install --frozen-lockfile
  NEXT_SERVER_ACTIONS_ENCRYPTION_KEY="$TF_VAR_server_actions_key" pnpm build
)

if [ -n "$(find "$WORK/.next/standalone" -type l)" ]; then
  echo "error: standalone output contains symlinks; zip deploy would break" >&2
  exit 1
fi

OUT="$ROOT/infra/.build"
rm -rf "$OUT" "$ROOT/infra/app.zip" && mkdir -p "$OUT/.next"
cp -R "$WORK/.next/standalone/." "$OUT/"
cp -R "$WORK/.next/static" "$OUT/.next/static"
[ -d "$WORK/public" ] && cp -R "$WORK/public" "$OUT/public"

(cd "$OUT" && zip -qr ../app.zip .)

az webapp deploy -g "$RG" -n "$APP" --src-path infra/app.zip --type zip
echo "Deployed: $(terraform -chdir=infra output -raw app_service_url)"
