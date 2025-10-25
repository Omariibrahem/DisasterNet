# Create a new Virtual Private Cloud (VPC)
resource "huaweicloud_vpc" "main" {
  name = "disasternet-vpc"
  cidr = "192.168.0.0/16"
}

# Create a subnet within the VPC
resource "huaweicloud_vpc_subnet" "main" {
  name = "disasternet-subnet"
  cidr = "192.168.1.0/24"
  gateway_ip = "192.168.1.1"
  vpc_id = huaweicloud_vpc.main.id
}