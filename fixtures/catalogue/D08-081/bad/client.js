// catalogue D08-081, bad form. INTENTIONAL (CWE-319): gRPC client with insecure credentials.
const grpc = require('@grpc/grpc-js');
const client = new Svc('api.example.invalid:50051', grpc.credentials.createInsecure());
module.exports = client;
