import * as grpc from '@grpc/grpc-js';
import * as protoLoader from '@grpc/proto-loader';
import path from 'path';

const PROTO_PATH = path.join(__dirname, '../../../pb/demo.proto');

const packageDefinition = protoLoader.loadSync(PROTO_PATH, {
    keepCase: true,
    longs: String,
    enums: String,
    defaults: true,
    oneofs: true,
});

const proto = grpc.loadPackageDefinition(packageDefinition) as any;

const CART_ADDR = process.env.CART_ADDR || 'localhost:7070';

export const cartClient = new proto.oteldemo.CartService(
    CART_ADDR,
    grpc.credentials.createInsecure()
);

export { grpc };
