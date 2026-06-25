import { recommendationClient, grpc } from './client';

export const resolvers = {
    Query: {
        recommendations: (
            _: unknown,
            args: { userId: string; productIds: string[] }
        ) => {
            console.log(`[recommendation-dgs] → recommendations called for userId: ${args.userId}`);
            return new Promise((resolve, reject) => {
                recommendationClient.ListRecommendations(
                    { user_id: args.userId, product_ids: args.productIds },
                    (err: grpc.ServiceError | null, response: { product_ids: string[] }) => {
                        if (err) {
                            console.error('gRPC error [ListRecommendations]:', err.message);
                            return reject(err);
                        }
                        resolve(response.product_ids);
                    }
                );
            });
        },
    },
};
