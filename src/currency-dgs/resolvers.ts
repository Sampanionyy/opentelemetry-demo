import { currencyClient, grpc } from './client';

export const resolvers = {
    Query: {
        supportedCurrencies: () => {
            console.log('[currency-dgs] → supportedCurrencies called');
            return new Promise((resolve, reject) => {
                currencyClient.GetSupportedCurrencies(
                    {},
                    (err: grpc.ServiceError | null, response: { currency_codes: string[] }) => {
                        if (err) {
                            console.error('gRPC error [GetSupportedCurrencies]:', err.message);
                            return reject(err);
                        }
                        resolve(response.currency_codes);
                    }
                );
            });
        },

        convertCurrency: (
            _: unknown,
            args: { fromCode: string; units: string; nanos: number; toCode: string }
        ) => {
            console.log(`[currency-dgs] → convertCurrency called: ${args.fromCode} → ${args.toCode}`);
            return new Promise((resolve, reject) => {
                currencyClient.Convert(
                    {
                        from: {
                            currency_code: args.fromCode,
                            units: args.units,
                            nanos: args.nanos,
                        },
                        to_code: args.toCode,
                    },
                    (err: grpc.ServiceError | null, response: { currency_code: string; units: string; nanos: number }) => {
                        if (err) {
                            console.error('gRPC error [Convert]:', err.message);
                            return reject(err);
                        }
                        resolve({
                            currencyCode: response.currency_code,
                            units: response.units,
                            nanos: response.nanos,
                        });
                    }
                );
            });
        },
    },
};