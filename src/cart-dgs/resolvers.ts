import { cartClient, grpc } from './client';

export const resolvers = {
    Query: {
        getCart: (_: unknown, args: { userId: string }) => {
            console.log(`[cart-dgs] → getCart called for userId: ${args.userId}`);
            return new Promise((resolve, reject) => {
                cartClient.GetCart(
                    { user_id: args.userId },
                    (err: grpc.ServiceError | null, response: { user_id: string; items: { product_id: string; quantity: number }[] }) => {
                        if (err) {
                            console.error('gRPC error [GetCart]:', err.message);
                            return reject(err);
                        }
                        resolve({
                            userId: response.user_id,
                            items: response.items.map(item => ({
                                productId: item.product_id,
                                quantity: item.quantity,
                            })),
                        });
                    }
                );
            });
        },
    },
    Mutation: {
        addItemToCart: (_: unknown, args: { userId: string; productId: string; quantity: number }) => {
            console.log(`[cart-dgs] → addItemToCart called for userId: ${args.userId}, productId: ${args.productId}`);
            return new Promise((resolve, reject) => {
                cartClient.AddItem(
                    { user_id: args.userId, item: { product_id: args.productId, quantity: args.quantity } },
                    (err: grpc.ServiceError | null) => {
                        if (err) {
                            console.error('gRPC error [AddItem]:', err.message);
                            return reject(err);
                        }
                        resolve(true);
                    }
                );
            });
        },
        emptyCart: (_: unknown, args: { userId: string }) => {
            console.log(`[cart-dgs] → emptyCart called for userId: ${args.userId}`);
            return new Promise((resolve, reject) => {
                cartClient.EmptyCart(
                    { user_id: args.userId },
                    (err: grpc.ServiceError | null) => {
                        if (err) {
                            console.error('gRPC error [EmptyCart]:', err.message);
                            return reject(err);
                        }
                        resolve(true);
                    }
                );
            });
        },
    },
};
