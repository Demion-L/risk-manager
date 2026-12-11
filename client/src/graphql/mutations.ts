import { gql } from "@apollo/client";

export const CREATE_RISK = gql`
  mutation CreateRisk($input: CreateRiskInput!) {
    createRisk(input: $input) {
      _id
      name
      description
      category {
        id
        name
      }
    }
  }
`;

export const UPDATE_RISK = gql`
  mutation UpdateRisk($id: ID!, $input: UpdateRiskInput!) {
    updateRisk(id: $id, input: $input) {
      _id
      name
      description
    }
  }
`;

export const DELETE_RISK = gql`
  mutation DeleteRisk($id: ID!) {
    deleteRisk(id: $id)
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
