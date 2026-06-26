import { productCatalogClient, grpc } from './client';

type ProtoProduct = {
    id: string;
    name: string;
    description: string;
    picture: string;
    price_usd: { currency_code: string; units: string; nanos: number };
    categories: string[];
};

function mapProduct(p: ProtoProduct) {
    return {
        id: p.id,
        name: p.name,
        description: p.description,
        picture: p.picture,
        priceUsd: {
            currencyCode: p.price_usd.currency_code,
            units: p.price_usd.units,
            nanos: p.price_usd.nanos,
        },
        categories: p.categories,
    };
}

export const resolvers = {
    Query: {
        listProducts: (_: unknown) => {
            console.log('[product-catalog-dgs] → listProducts called');
            return new Promise((resolve, reject) => {
                productCatalogClient.ListProducts(
                    {},
                    (err: grpc.ServiceError | null, response: { products: ProtoProduct[] }) => {
                        if (err) {
                            console.error('gRPC error [ListProducts]:', err.message);
                            return reject(err);
                        }
                        resolve(response.products.map(mapProduct));
                    }
                );
            });
        },

        getProduct: (_: unknown, args: { id: string }) => {
            console.log(`[product-catalog-dgs] → getProduct called for id: ${args.id}`);
            return new Promise((resolve, reject) => {
                productCatalogClient.GetProduct(
                    { id: args.id },
                    (err: grpc.ServiceError | null, response: ProtoProduct) => {
                        if (err) {
                            console.error('gRPC error [GetProduct]:', err.message);
                            return reject(err);
                        }
                        resolve(mapProduct(response));
                    }
                );
            });
        },

        searchProducts: (_: unknown, args: { query: string }) => {
            console.log(`[product-catalog-dgs] → searchProducts called with query: ${args.query}`);
            return new Promise((resolve, reject) => {
                productCatalogClient.SearchProducts(
                    { query: args.query },
                    (err: grpc.ServiceError | null, response: { results: ProtoProduct[] }) => {
                        if (err) {
                            console.error('gRPC error [SearchProducts]:', err.message);
                            return reject(err);
                        }
                        resolve(response.results.map(mapProduct));
                    }
                );
            });
        },
    },
};
