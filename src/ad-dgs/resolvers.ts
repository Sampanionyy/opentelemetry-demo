import { adClient, grpc } from './client';

export const resolvers = {
    Query: {
        ads: (
            _: unknown,
            args: { contextKeys: string[] }
        ) => {
            console.log(`[ad-dgs] → ads called with contextKeys: ${args.contextKeys}`);
            return new Promise((resolve, reject) => {
                adClient.GetAds(
                    { context_keys: args.contextKeys },
                    (err: grpc.ServiceError | null, response: { ads: { redirect_url: string; text: string }[] }) => {
                        if (err) {
                            console.error('gRPC error [GetAds]:', err.message);
                            return reject(err);
                        }
                        resolve(
                            response.ads.map(ad => ({
                                redirectUrl: ad.redirect_url,
                                text: ad.text,
                            }))
                        );
                    }
                );
            });
        },
    },
};
