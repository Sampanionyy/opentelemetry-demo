import { gql } from 'graphql-tag';

export const typeDefs = gql`
  extend schema
    @link(url: "https://specs.apollo.dev/federation/v2.0", import: ["@key"])

  type Query {
    # rpc ListRecommendations(ListRecommendationsRequest) returns (ListRecommendationsResponse)
    recommendations(userId: String!, productIds: [String!]!): [String!]!
  }
`;
