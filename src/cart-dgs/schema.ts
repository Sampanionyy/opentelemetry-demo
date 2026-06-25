import { gql } from 'graphql-tag';

export const typeDefs = gql`
  extend schema
    @link(url: "https://specs.apollo.dev/federation/v2.0", import: ["@key"])

  type CartItem {
    productId: String!
    quantity: Int!
  }

  type Cart {
    userId: String!
    items: [CartItem!]!
  }

  type Query {
    # rpc GetCart(GetCartRequest) returns (Cart)
    getCart(userId: String!): Cart!
  }

  type Mutation {
    # rpc AddItem(AddItemRequest) returns (Empty)
    addItemToCart(userId: String!, productId: String!, quantity: Int!): Boolean!
    # rpc EmptyCart(EmptyCartRequest) returns (Empty)
    emptyCart(userId: String!): Boolean!
  }
`;
