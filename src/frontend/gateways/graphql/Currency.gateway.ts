// Copyright The OpenTelemetry Authors
// SPDX-License-Identifier: Apache-2.0

import { Money } from '../../protos/demo';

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

const CurrencyGraphQLGateway = () => ({
    async getSupportedCurrencies(): Promise<{ currencyCodes: string[] }> {
        const data = await gqlFetch<{ supportedCurrencies: string[] }>(`
      query { supportedCurrencies }
    `);
        return { currencyCodes: data.supportedCurrencies };
    },

    async convert(from: Money, toCode: string): Promise<Money> {
        const data = await gqlFetch<{ convertCurrency: { currencyCode: string; units: string; nanos: number } }>(
            `query ConvertCurrency($fromCode: String!, $units: String!, $nanos: Int!, $toCode: String!) {
        convertCurrency(fromCode: $fromCode, units: $units, nanos: $nanos, toCode: $toCode) {
          currencyCode
          units
          nanos
        }
      }`,
            {
                fromCode: from.currencyCode,
                units: String(from.units),
                nanos: from.nanos,
                toCode,
            }
        );
        return {
            currencyCode: data.convertCurrency.currencyCode,
            units: parseInt(data.convertCurrency.units, 10),
            nanos: data.convertCurrency.nanos,
        };
    },
});

export default CurrencyGraphQLGateway();
