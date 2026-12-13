output "acr_login_server" {
  description = "Login server of the container registry."
  value       = azurerm_container_registry.main.login_server
}

output "acr_name" {
  description = "Name of the container registry."
  value       = azurerm_container_registry.main.name
}

output "app_service_name" {
  description = "Name of the App Service web app."
  value       = azurerm_linux_web_app.main.name
}

output "app_service_url" {
  description = "Public URL of the App Service web app."
  value       = "https://${azurerm_linux_web_app.main.default_hostname}"
}

output "container_app_name" {
  description = "Name of the Container App (null until image_tag is set)."
  value       = one(azurerm_container_app.main[*].name)
}

output "container_app_url" {
  description = "Public URL of the Container App (null until image_tag is set)."
  value       = length(azurerm_container_app.main) == 0 ? null : "https://${azurerm_container_app.main[0].ingress[0].fqdn}"
}

output "image_repository" {
  description = "Repository name used for the container image in ACR."
  value       = var.prefix
}

output "resource_group" {
  description = "Name of the resource group."
  value       = azurerm_resource_group.main.name
}
