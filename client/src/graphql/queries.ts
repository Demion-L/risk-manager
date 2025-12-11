import { gql } from "@apollo/client";

export const GET_RISKS = gql`
  query GetRisks($page: Int!, $limit: Int!) {
    risks(page: $page, limit: $limit) {
      items {
        _id
        name
        description
        category {
          _id
          name
        }
      }
      total
    }
  }
`;

export const GET_CATEGORIES = gql`
  query GetCategories {
    categories {
      _id
      name
    }
  }
`;