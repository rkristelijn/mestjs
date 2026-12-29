// catalogue D08-081, safe form: gRPC server with TLS credentials.
import * as grpc from '@grpc/grpc-js';
const server = new grpc.Server();
const creds = grpc.ServerCredentials.createSsl(null, [{ private_key: key, cert_chain: cert }]);
server.bindAsync('0.0.0.0:50051', creds, () => {});
