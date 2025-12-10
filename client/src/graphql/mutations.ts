import { gql } from "@apollo/client";

export const CREATE_RISK = gql`
  mutation CreateRisk($input: CreateRiskInput!) {
    createRisk(input: $input) {
      _id
      name
      description
      category {
        _id
        name
      }
    }
  }
`;
