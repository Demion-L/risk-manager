import { gql } from "apollo-server";

export const typeDefs = gql`
  scalar Date

  type Category {
    id: ID!
    name: String!
    description: String
    createdBy: String!
    createdAt: Date
    updatedAt: Date
  }

  type Risk {
    id: ID!
    name: String!
    description: String
    category: Category!
    status: String!
    createdBy: String!
    createdAt: Date
    updatedAt: Date
  }

  type PagedRisks {
    items: [Risk!]!
    total: Int!
    page: Int!
    limit: Int!
  }

  type PagedCategories {
    items: [Category!]!
    total: Int!
    page: Int!
    limit: Int!
  }

  type Query {
    categories(page: Int = 1, limit: Int = 20, search: String): PagedCategories!
    risks(page: Int = 1, limit: Int = 20, search: String, hideResolved: Boolean = false): PagedRisks!
  }

  type Mutation {
    # Category
    addCategory(
      name: String!,
      description: String,
      createdBy: String!
    ): Category!

    removeCategory(id: ID!): Boolean!

    updateCategoryField(
      id: ID!,
      field: String!,
      value: String!
    ): Category!

    # Risk
    addRisk(
      name: String!,
      description: String,
      categoryId: ID!,
      status: String = "Unresolved",
      createdBy: String!
    ): Risk!

    removeRisk(id: ID!): Boolean!

    updateRiskStatus(
      id: ID!,
      status: String!
    ): Risk!

    updateRiskField(
      id: ID!,
      field: String!,
      value: String!
    ): Risk!
  }
`;
