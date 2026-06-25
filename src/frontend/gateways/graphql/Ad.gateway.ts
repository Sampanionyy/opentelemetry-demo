// Copyright The OpenTelemetry Authors
// SPDX-License-Identifier: Apache-2.0

const { GATEWAY_ADDR = 'http://gateway:4000' } = process.env;

async function gqlFetch<T>(query: string, variables?: Record<string, unknown>): Promise<T> {
    const res = await fetch(`${GATEWAY_ADDR}/graphql`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query, variables }),
    });
    const { data, errors } = await res.json();
    if (errors?.length) throw new Error(errors[0].message);
    return data as T;
}

const AdGraphQLGateway = () => ({
    async listAds(contextKeys: string[]): Promise<{ ads: { redirectUrl: string; text: string }[] }> {
        const data = await gqlFetch<{ ads: { redirectUrl: string; text: string }[] }>(
            `query GetAds($contextKeys: [String!]!) {
                ads(contextKeys: $contextKeys) {
                    redirectUrl
                    text
                }
            }`,
            { contextKeys }
        );
        return { ads: data.ads };
    },
});

export default AdGraphQLGateway();
