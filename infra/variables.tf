variable "app_service_sku" {
  description = "App Service plan SKU. B1 or higher is required for Always On."
  type        = string
  default     = "B1"
}

variable "container_max_replicas" {
  description = "Maximum Container App replicas. Keep at 1 for consistent ISR and cache demos."
  type        = number
  default     = 1
}

variable "container_min_replicas" {
  description = "Minimum Container App replicas."
  type        = number
  default     = 1
}

variable "image_tag" {
  description = "Container image tag in ACR. Leave empty to skip creating the Container App."
  type        = string
  default     = ""
}

variable "location" {
  description = "Azure region for all resources."
  type        = string
  default     = "westeurope"
}

variable "prefix" {
  description = "Name prefix (lowercase letters and digits). Also the container image repository name."
  type        = string
  default     = "nextazure"

  validation {
    condition     = can(regex("^[a-z][a-z0-9]{2,19}$", var.prefix))
    error_message = "Prefix must be 3-20 characters: lowercase letters and digits, starting with a letter."
  }
}

variable "server_actions_key" {
  description = "Base64-encoded 32-byte key (openssl rand -base64 32). Must also be used when building the app."
  type        = string
  sensitive   = true

  validation {
    # 32 bytes encode to 43 base64 characters plus one "=" pad. (base64decode()
    # cannot be used: random bytes are not valid UTF-8.)
    condition     = can(regex("^[A-Za-z0-9+/]{43}=$", var.server_actions_key))
    error_message = "server_actions_key must be a base64-encoded 32-byte value (openssl rand -base64 32)."
  }
}

variable "subscription_id" {
  description = "Azure subscription ID. Defaults to ARM_SUBSCRIPTION_ID or the az login subscription."
  type        = string
  default     = null
}
