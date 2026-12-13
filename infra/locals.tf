locals {
  suffix = random_string.suffix.result
  name   = "${var.prefix}-${local.suffix}"

  tags = {
    ManagedBy = "Terraform"
    Project   = var.prefix
  }
}
