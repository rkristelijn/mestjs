// catalogue D08-081, safe form: gRPC client with TLS credentials.
const grpc = require('@grpc/grpc-js');
const client = new Svc('api.example.invalid:50051', grpc.credentials.createSsl());
module.exports = client;
