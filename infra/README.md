# Azure deployment

Terraform creates: resource group, ACR, Log Analytics, an **App Service**
(Linux, Node 22) and a **Container Apps** environment (+ app once an image tag
is given). Both run the same Next.js standalone server.

## Prerequisites

`az login`, Terraform >= 1.6, Node + pnpm. (Docker is NOT needed: images are built in ACR.)

## 1. Provision

```bash
export TF_VAR_server_actions_key=$(openssl rand -base64 32)   # keep it! reuse for every build
cd infra
terraform init
terraform apply          # add -var subscription_id=... / -var location=... if needed
```

## 2a. Deploy to App Service

```bash
./infra/scripts/deploy-appservice.sh      # from repo root
```

Builds locally, zips `.next/standalone` (+ static, public) and runs `az webapp deploy`.

## 2b. Deploy to Container Apps

```bash
./infra/scripts/deploy-containerapp.sh    # optional arg: image tag (default: git short SHA)
```

Runs `az acr build`, then `terraform apply -var image_tag=<tag>`, which creates/updates the Container App.

URLs: `terraform -chdir=infra output`.

## Notes for the feature tests

- Container App is pinned to **1 replica** and App Service is a single instance:
  ISR / `use cache` / `revalidateTag` state lives in each instance's memory.
  With >1 instance, `/isr` and `/cache-components` will show different values
  per request until a shared `cacheHandlers` (e.g. Redis) is added.
- Restarts and redeploys reset caches; `/ssg` timestamp = build time.
- Streaming check: `curl -N https://<url>/streaming` should print chunks over ~5s.
- Tear down: `terraform -chdir=infra destroy`.
- The state file is local (git-ignored). Use an `azurerm` backend for team use.
