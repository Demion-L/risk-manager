import { useState } from "react";
import { useQuery, useMutation } from "@apollo/client/react";
import { GET_RISKS, GET_CATEGORIES } from "../graphql/queries";
import {
  CREATE_RISK,
  UPDATE_RISK,
  DELETE_RISK,
} from "../graphql/mutations";
import type {
  GetRisksResponse,
  GetCategoriesResponse,
  Risk,
  Category,
} from "../types";

export function useRisks(initialLimit = 10) {
  const [page, setPage] = useState(1);
  const limit = initialLimit;

  const { data, loading, error } = useQuery<GetRisksResponse>(GET_RISKS, {
    variables: { page, limit },
    fetchPolicy: "cache-and-network",
  });

  const { data: catData } = useQuery<GetCategoriesResponse>(
    GET_CATEGORIES,
    { variables: { page: 1, limit: 100 } }
  );

  const [createRiskMutation] = useMutation(CREATE_RISK, {
    refetchQueries: [{ query: GET_RISKS, variables: { page, limit } }],
  });

  const [updateRiskMutation] = useMutation(UPDATE_RISK, {
    refetchQueries: [{ query: GET_RISKS, variables: { page, limit } }],
  });

  const [deleteRiskMutation] = useMutation(DELETE_RISK, {
    refetchQueries: [{ query: GET_RISKS, variables: { page, limit } }],
  });

  const risks: Risk[] = data?.risks.items ?? [];
  const total: number = data?.risks.total ?? 0;
  const pages: number = Math.ceil(total / limit);
  const categories: Category[] = catData?.categories.items ?? [];

  const createRisk = (input: {
    name: string;
    description: string;
    categoryId: string | null;
  }) => createRiskMutation({ variables: { input } });

  const updateRisk = (id: string, input: {
    name: string;
    description: string;
    categoryId: string | null;
  }) => updateRiskMutation({ variables: { id, input } });

  const deleteRisk = (id: string) =>
    deleteRiskMutation({ variables: { id } });

  return {
    risks,
    total,
    pages,
    loading,
    error,
    page,
    setPage,
    categories,
    createRisk,
    updateRisk,
    deleteRisk,
  };
}
