# catalogue D05-016, safe form: IMDSv2 required, hop limit 1.
resource "aws_instance" "app" {
  ami           = "ami-example"
  instance_type = "t3.micro"
  metadata_options {
    http_tokens                 = "required"
    http_put_response_hop_limit = 1
  }
}
