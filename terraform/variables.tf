variable "region" {
  description = "Huawei Cloud region to deploy to (e.g., af-north-1)"
  type        = string
  default     = "af-north-1" # Your region for Northern Africa
}

variable "cluster_name" {
  description = "Name for your CCE cluster"
  type        = string
  default     = "disasternet-cluster"
}

variable "image_name" {
  description = "Name of the application image"
  type        = string
  default     = "disasternet-frontend"
}

variable "image_version" {
  description = "Version tag for the image"
  type        = string
  default     = "1.0"
}