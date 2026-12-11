import { useState } from "react";
import { useQuery, useMutation } from "@apollo/client/react";
import { GET_CATEGORIES } from "../graphql/queries";
import { ADD_CATEGORY, REMOVE_CATEGORY } from "../graphql/mutations";
import type { GetCategoriesResponse, Category } from "../types";
import { useAuth } from "../auth/useAuth";

export function useCategories(limit = 10) {
  const { user } = useAuth();
  const [page, setPage] = useState(1);

  const { data, loading, error } = useQuery<GetCategoriesResponse>(
    GET_CATEGORIES,
    {
      variables: { page, limit },
      fetchPolicy: "cache-and-network",
    }
  );

  const [addCategoryMutation] = useMutation(ADD_CATEGORY, {
    refetchQueries: ["GetCategories"],
  });

  const [removeCategoryMutation] = useMutation(REMOVE_CATEGORY, {
    refetchQueries: ["GetCategories"],
  });

  const categories: Category[] = data?.categories.items ?? [];
  const total: number = data?.categories.total ?? 0;
  const pages: number = Math.ceil(total / limit);

  const createCategory = (input: { name: string; description?: string }) =>
    addCategoryMutation({
      variables: { ...input, createdBy: user ?? "unknown" },
    });

  const deleteCategory = (id: string) =>
    removeCategoryMutation({ variables: { id } });

  return {
    categories,
    total,
    pages,
    page,
    setPage,
    loading,
    error,
    createCategory,
    deleteCategory,
  };
}
