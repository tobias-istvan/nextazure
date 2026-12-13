provider "azurerm" {
  # null falls back to ARM_SUBSCRIPTION_ID or the `az login` default subscription.
  subscription_id = var.subscription_id

  features {}
}
