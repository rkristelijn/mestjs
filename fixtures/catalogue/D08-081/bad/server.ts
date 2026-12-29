// catalogue D08-081, bad form. INTENTIONAL (CWE-319): gRPC server bound insecurely.
import * as grpc from '@grpc/grpc-js';
const server = new grpc.Server();
server.bindAsync('0.0.0.0:50051', grpc.ServerCredentials.createInsecure(), () => {});
