import { useState } from "react";
import { useQuery, useMutation } from "@apollo/client/react";
import { GET_RISKS, GET_CATEGORIES } from "../graphql/queries";
import { ADD_RISK, UPDATE_RISK_FIELD, REMOVE_RISK } from "../graphql/mutations";
import type {
  GetRisksResponse,
  GetCategoriesResponse,
  Risk,
  Category,
} from "../types";
import { useAuth } from "../auth/useAuth";

export function useRisks(initialLimit = 10) {
  const { user } = useAuth();
  const [page, setPage] = useState(1);
  const limit = initialLimit;

  const { data, loading, error } = useQuery<GetRisksResponse>(GET_RISKS, {
    variables: { page, limit },
    fetchPolicy: "cache-and-network",
  });

  const { data: catData } = useQuery<GetCategoriesResponse>(GET_CATEGORIES, {
    variables: { page: 1, limit: 100 },
  });

  const [addRiskMutation] = useMutation(ADD_RISK, {
    refetchQueries: ["GetRisks"],
  });

  const [updateFieldMutation] = useMutation(UPDATE_RISK_FIELD, {
    refetchQueries: ["GetRisks"],
  });

  const [removeRiskMutation] = useMutation(REMOVE_RISK, {
    refetchQueries: ["GetRisks"],
  });

  const risks: Risk[] = data?.risks.items ?? [];
  const total: number = data?.risks.total ?? 0;
  const pages: number = Math.ceil(total / limit);
  const categories: Category[] = catData?.categories.items ?? [];

  const createRisk = (input: {
    name: string;
    description: string;
    categoryId: string;
  }) =>
    addRiskMutation({
      variables: { ...input, createdBy: user ?? "unknown" },
    });

  // server can only edit one field per call, and category can't be changed
  const updateRisk = async (
    risk: Risk,
    input: { name: string; description: string }
  ) => {
    if (input.name !== risk.name) {
      await updateFieldMutation({
        variables: { id: risk.id, field: "name", value: input.name },
      });
    }
    if (input.description !== risk.description) {
      await updateFieldMutation({
        variables: { id: risk.id, field: "description", value: input.description },
      });
    }
  };

  const deleteRisk = (id: string) => removeRiskMutation({ variables: { id } });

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
