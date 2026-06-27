import { gql } from 'graphql-tag';

export const typeDefs = gql`
  extend schema
    @link(url: "https://specs.apollo.dev/federation/v2.0", import: ["@key", "@shareable"])

  type Money @shareable {
    currencyCode: String!
    units: String!
    nanos: Int!
  }

  type Product {
    id: String!
    name: String!
    description: String!
    picture: String!
    priceUsd: Money!
    categories: [String!]!
  }

  type Query {
    # rpc ListProducts(Empty) returns (ListProductsResponse)
    listProducts: [Product!]!
    # rpc GetProduct(GetProductRequest) returns (Product)
    getProduct(id: String!): Product!
    # rpc SearchProducts(SearchProductsRequest) returns (SearchProductsResponse)
    searchProducts(query: String!): [Product!]!
  }
`;
