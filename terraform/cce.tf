# 1. Create the SWR Repository to store our Docker image
resource "huaweicloud_swr_repository" "main" {
  name         = var.image_name
  organization = "disasternet" 
  category     = "app_server" # Corrected category
  is_public    = false
}

# 2. Create the CCE Kubernetes Cluster
resource "huaweicloud_cce_cluster" "main" {
  name        = var.cluster_name
  flavor_id   = "cce.s2.small" 
  vpc_id      = huaweicloud_vpc.main.id
  subnet_id   = huaweicloud_vpc_subnet.main.id
  container_network_type = "vpc-router"
}

# 3. Create a Node Pool (the VM worker nodes)
resource "huaweicloud_cce_node_pool" "main" {
  cluster_id         = huaweicloud_cce_cluster.main.id
  name               = "main-pool"
  initial_node_count = 1
  os                 = "EulerOS 2.5"
  subnet_id          = huaweicloud_vpc_subnet.main.id
  flavor_id          = "s3.xlarge.2" 

  # --- THIS IS THE FIX ---
  # 'root_volume' is a singular block
  root_volume {
    size       = 40
    volumetype = "SATA" 
  }

  # 'data_volumes' is a plural block
  data_volumes {
    size       = 100
    volumetype = "SATA" 
  }
  # --- END OF FIX ---
}