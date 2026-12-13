#!/usr/bin/env bash
# Build the image in ACR (no local Docker needed), then create/update the Container App.
# Requires: TF_VAR_server_actions_key, az login.
set -euo pipefail
cd "$(dirname "$0")/../.."

: "${TF_VAR_server_actions_key:?export TF_VAR_server_actions_key first}"
ACR=$(terraform -chdir=infra output -raw acr_name)
REPO=$(terraform -chdir=infra output -raw image_repository)
TAG=${1:-$(git rev-parse --short HEAD)}

az acr build -r "$ACR" -t "$REPO:$TAG" \
  --build-arg NEXT_SERVER_ACTIONS_ENCRYPTION_KEY="$TF_VAR_server_actions_key" .

terraform -chdir=infra apply -auto-approve -var "image_tag=$TAG"
echo "Deployed: $(terraform -chdir=infra output -raw container_app_url)"
