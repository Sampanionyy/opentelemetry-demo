import * as grpc from '@grpc/grpc-js';
import * as protoLoader from '@grpc/proto-loader';
import path from 'path';

// But de ce fichier : pont entre les services gRPC et le DGS (GraphQL) 
// pour le service CartService - on expose le service gRPC via un client gRPC pour le DGS

// Load the protobuf definition for the CartService
const PROTO_PATH = path.join(__dirname, '../../../pb/demo.proto');

// Lit et parse le fichier proto pour générer les définitions de service gRPC
const packageDefinition = protoLoader.loadSync(PROTO_PATH, {
    keepCase: true,
    longs: String,
    enums: String,
    defaults: true,
    oneofs: true,
});

// Charge le package gRPC à partir de la définition du package
const proto = grpc.loadPackageDefinition(packageDefinition) as any;

const CART_ADDR = process.env.CART_ADDR || 'localhost:7070';

export const cartClient = new proto.oteldemo.CartService(
    CART_ADDR,
    grpc.credentials.createInsecure()
);

export { grpc };
