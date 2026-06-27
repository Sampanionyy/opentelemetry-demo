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

const PRODUCT_FIELDS = `
    id
    name
    description
    picture
    priceUsd { currencyCode units nanos }
    categories
`;

const ProductCatalogGraphQLGateway = () => ({
    async listProducts(): Promise<{ products: any[] }> {
        const data = await gqlFetch<{ listProducts: any[] }>(
            `query ListProducts { listProducts { ${PRODUCT_FIELDS} } }`
        );
        return { products: data.listProducts };
    },

    async getProduct(id: string): Promise<any> {
        const data = await gqlFetch<{ getProduct: any }>(
            `query GetProduct($id: String!) { getProduct(id: $id) { ${PRODUCT_FIELDS} } }`,
            { id }
        );
        return data.getProduct;
    },
});

export default ProductCatalogGraphQLGateway();
