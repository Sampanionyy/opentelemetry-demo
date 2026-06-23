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

const AD_ADDR = process.env.AD_ADDR || 'localhost:9555';

export const adClient = new proto.oteldemo.AdService(
    AD_ADDR,
    grpc.credentials.createInsecure()
);

export { grpc };
