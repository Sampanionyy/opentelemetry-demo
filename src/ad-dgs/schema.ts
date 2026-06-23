import { gql } from 'graphql-tag';

export const typeDefs = gql`
  extend schema
    @link(url: "https://specs.apollo.dev/federation/v2.0", import: ["@key"])

  type Ad {
    redirectUrl: String!
    text: String!
  }

  type Query {
    # rpc GetAds(AdRequest) returns (AdResponse)
    ads(contextKeys: [String!]!): [Ad!]!
  }
`;
