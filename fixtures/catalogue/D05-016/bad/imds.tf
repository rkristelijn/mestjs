# catalogue D05-016, bad form. INTENTIONAL (CWE-918): IMDSv1 allowed, hop limit 2.
resource "aws_instance" "app" {
  ami           = "ami-example"
  instance_type = "t3.micro"
  metadata_options {
    http_tokens                 = "optional"
    http_put_response_hop_limit = 2
  }
}
