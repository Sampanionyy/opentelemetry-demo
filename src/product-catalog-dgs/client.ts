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

const PRODUCT_CATALOG_ADDR = process.env.PRODUCT_CATALOG_ADDR || 'localhost:3550';

export const productCatalogClient = new proto.oteldemo.ProductCatalogService(
    PRODUCT_CATALOG_ADDR,
    grpc.credentials.createInsecure()
);

export { grpc };
