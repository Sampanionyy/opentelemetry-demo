import { gql } from 'graphql-tag';

export const typeDefs = gql`
  extend schema
    @link(url: "https://specs.apollo.dev/federation/v2.0", import: ["@key", "@shareable"])

  # Correspond à "message Money" dans demo.proto
  # On passe en camelCase (convention GraphQL)
  # units est String car c'est un int64 dans le proto :
  # JavaScript ne peut pas représenter précisément les très grands int64
  type Money @shareable {
    currencyCode: String!
    units: String!
    nanos: Int!
  }
 
  type Query {
    # rpc GetSupportedCurrencies(Empty) returns (GetSupportedCurrenciesResponse)
    supportedCurrencies: [String!]!
 
    # rpc Convert(CurrencyConversionRequest) returns (Money)
    convertCurrency(
      fromCode: String!
      units: String!
      nanos: Int!
      toCode: String!
    ): Money!
  }
`;