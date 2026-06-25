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

const RecommendationsGraphQLGateway = () => ({
    async listRecommendations(userId: string, productIds: string[]): Promise<{ productIds: string[] }> {
        const data = await gqlFetch<{ recommendations: string[] }>(
            `query GetRecommendations($userId: String!, $productIds: [String!]!) {
                recommendations(userId: $userId, productIds: $productIds)
            }`,
            { userId, productIds }
        );
        return { productIds: data.recommendations };
    },
});

export default RecommendationsGraphQLGateway();
