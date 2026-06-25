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

const CartGraphQLGateway = () => ({
    async getCart(userId: string): Promise<{ userId: string; items: { productId: string; quantity: number }[] }> {
        const data = await gqlFetch<{ getCart: { userId: string; items: { productId: string; quantity: number }[] } }>(
            `query GetCart($userId: String!) {
                getCart(userId: $userId) {
                    userId
                    items { productId quantity }
                }
            }`,
            { userId }
        );
        return data.getCart;
    },

    async addItem(userId: string, item: { productId: string; quantity: number }): Promise<void> {
        await gqlFetch(
            `mutation AddItem($userId: String!, $productId: String!, $quantity: Int!) {
                addItemToCart(userId: $userId, productId: $productId, quantity: $quantity)
            }`,
            { userId, productId: item.productId, quantity: item.quantity }
        );
    },

    async emptyCart(userId: string): Promise<void> {
        await gqlFetch(
            `mutation EmptyCart($userId: String!) {
                emptyCart(userId: $userId)
            }`,
            { userId }
        );
    },
});

export default CartGraphQLGateway();
