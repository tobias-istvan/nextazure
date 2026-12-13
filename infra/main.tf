resource "random_string" "suffix" {
  length  = 5
  upper   = false
  special = false
}

resource "azurerm_resource_group" "main" {
  name     = "rg-${local.name}"
  location = var.location
  tags     = local.tags
}

# -----------------------------------------------------------------------------
# Shared: container registry and logs
# -----------------------------------------------------------------------------

resource "azurerm_container_registry" "main" {
  name                = "acr${var.prefix}${local.suffix}"
  resource_group_name = azurerm_resource_group.main.name
  location            = azurerm_resource_group.main.location
  sku                 = "Basic"
  admin_enabled       = false
  tags                = local.tags
}

resource "azurerm_log_analytics_workspace" "main" {
  name                = "log-${local.name}"
  resource_group_name = azurerm_resource_group.main.name
  location            = azurerm_resource_group.main.location
  sku                 = "PerGB2018"
  retention_in_days   = 30
  tags                = local.tags
}

# -----------------------------------------------------------------------------
# Option A: App Service (Node runtime, zip deploy of .next/standalone)
# -----------------------------------------------------------------------------

resource "azurerm_service_plan" "main" {
  name                = "asp-${local.name}"
  resource_group_name = azurerm_resource_group.main.name
  location            = azurerm_resource_group.main.location
  os_type             = "Linux"
  sku_name            = var.app_service_sku
  tags                = local.tags
}

resource "azurerm_linux_web_app" "main" {
  name                = "app-${local.name}"
  resource_group_name = azurerm_resource_group.main.name
  location            = azurerm_resource_group.main.location
  service_plan_id     = azurerm_service_plan.main.id
  https_only          = true
  tags                = local.tags

  app_settings = {
    HOSTNAME                           = "0.0.0.0"
    NEXT_SERVER_ACTIONS_ENCRYPTION_KEY = var.server_actions_key
    NEXT_TELEMETRY_DISABLED            = "1"
    SCM_DO_BUILD_DURING_DEPLOYMENT     = "false"
  }

  site_config {
    always_on           = true
    app_command_line    = "node server.js"
    ftps_state          = "Disabled"
    minimum_tls_version = "1.2"

    application_stack {
      node_version = "22-lts"
    }
  }
}

# -----------------------------------------------------------------------------
# Option B: Container Apps (Docker image from ACR)
# -----------------------------------------------------------------------------

resource "azurerm_user_assigned_identity" "main" {
  name                = "id-${local.name}"
  resource_group_name = azurerm_resource_group.main.name
  location            = azurerm_resource_group.main.location
  tags                = local.tags
}

resource "azurerm_role_assignment" "acr_pull" {
  scope                = azurerm_container_registry.main.id
  role_definition_name = "AcrPull"
  principal_id         = azurerm_user_assigned_identity.main.principal_id
}

resource "azurerm_container_app_environment" "main" {
  name                       = "cae-${local.name}"
  resource_group_name        = azurerm_resource_group.main.name
  location                   = azurerm_resource_group.main.location
  log_analytics_workspace_id = azurerm_log_analytics_workspace.main.id
  tags                       = local.tags

  # Azure adds a default "Consumption" workload profile that the provider
  # otherwise tries to remove on every plan.
  lifecycle {
    ignore_changes = [workload_profile]
  }
}

# Created only once an image tag is provided (push the image to ACR first).
resource "azurerm_container_app" "main" {
  count      = var.image_tag == "" ? 0 : 1
  depends_on = [azurerm_role_assignment.acr_pull]

  name                         = "ca-${local.name}"
  resource_group_name          = azurerm_resource_group.main.name
  container_app_environment_id = azurerm_container_app_environment.main.id
  revision_mode                = "Single"
  tags                         = local.tags

  identity {
    type         = "UserAssigned"
    identity_ids = [azurerm_user_assigned_identity.main.id]
  }

  registry {
    server   = azurerm_container_registry.main.login_server
    identity = azurerm_user_assigned_identity.main.id
  }

  secret {
    name  = "actions-key"
    value = var.server_actions_key
  }

  ingress {
    external_enabled = true
    target_port      = 3000
    transport        = "auto"

    traffic_weight {
      latest_revision = true
      percentage      = 100
    }
  }

  template {
    # ISR and use-cache state is held in memory per replica; keep 1 for clean demos.
    min_replicas = var.container_min_replicas
    max_replicas = var.container_max_replicas

    container {
      name   = "web"
      image  = "${azurerm_container_registry.main.login_server}/${var.prefix}:${var.image_tag}"
      cpu    = 0.5
      memory = "1Gi"

      env {
        name  = "HOSTNAME"
        value = "0.0.0.0"
      }

      env {
        name  = "PORT"
        value = "3000"
      }

      env {
        name        = "NEXT_SERVER_ACTIONS_ENCRYPTION_KEY"
        secret_name = "actions-key"
      }

      liveness_probe {
        transport = "HTTP"
        path      = "/"
        port      = 3000
      }
    }
  }
}
