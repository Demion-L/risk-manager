import { gql } from "@apollo/client";

export const ADD_RISK = gql`
  mutation AddRisk(
    $name: String!
    $description: String
    $categoryId: ID!
    $createdBy: String!
  ) {
    addRisk(
      name: $name
      description: $description
      categoryId: $categoryId
      createdBy: $createdBy
    ) {
      id
      name
      description
      status
      createdBy
      category {
        id
        name
      }
    }
  }
`;

export const UPDATE_RISK_FIELD = gql`
  mutation UpdateRiskField($id: ID!, $field: String!, $value: String!) {
    updateRiskField(id: $id, field: $field, value: $value) {
      id
      name
      description
    }
  }
`;

export const REMOVE_RISK = gql`
  mutation RemoveRisk($id: ID!) {
    removeRisk(id: $id)
  }
`;

export const ADD_CATEGORY = gql`
  mutation AddCategory($name: String!, $description: String, $createdBy: String!) {
    addCategory(name: $name, description: $description, createdBy: $createdBy) {
      id
      name
      description
      createdBy
    }
  }
`;

export const REMOVE_CATEGORY = gql`
  mutation RemoveCategory($id: ID!) {
    removeCategory(id: $id)
  }
`;
