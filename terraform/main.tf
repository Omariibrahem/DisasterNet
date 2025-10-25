# 1. Configure the Huawei Cloud Provider
terraform {
  required_providers {
    huaweicloud = {
      source  = "huaweicloud/huaweicloud"
      version = ">= 1.50.0" # Use a recent version
    }
    kubernetes = {
      source  = "hashicorp/kubernetes"
      version = ">= 2.20.0"
    }
  }
}

# Use the AK/SK from environment variables
provider "huaweicloud" {
  region = var.region
}

# 2. Configure the Kubernetes Provider
# This tells Terraform how to talk to the CCE cluster
# It gets its credentials *dynamically* from the cluster we create in cce.tf
provider "kubernetes" {
  host = huaweicloud_cce_cluster.main.cluster_external_endpoint

  client_certificate     = base64decode(huaweicloud_cce_cluster.main.kube_config.0.client_certificate)
  client_key             = base64decode(huaweicloud_cce_cluster.main.kube_config.0.client_key)
  cluster_ca_certificate = base64decode(huaweicloud_cce_cluster.main.kube_config.0.cluster_ca_certificate)
}