import * as grpc from '@grpc/grpc-js';
import * as protoLoader from '@grpc/proto-loader';
import path from 'path';


const PROTO_PATH = path.join(__dirname, '../../../pb/demo.proto');

// pour charger le proto et générer les stubs gRPC
const packageDefinition = protoLoader.loadSync(PROTO_PATH, {
    keepCase: true,  
    longs: String,   
    enums: String,
    defaults: true,
    oneofs: true,
});

const proto = grpc.loadPackageDefinition(packageDefinition) as any;

// CURRENCY_ADDR injecté par docker-compose, ex: "currency:7001"
const CURRENCY_ADDR = process.env.CURRENCY_ADDR || 'localhost:7001';

// On instancie le client gRPC pour CurrencyService
// createInsecure() = pas de TLS, on est dans le réseau interne Docker
export const currencyClient = new proto.oteldemo.CurrencyService(
    CURRENCY_ADDR,
    grpc.credentials.createInsecure()
);

export { grpc };
