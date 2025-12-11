import { useQuery, useMutation } from "@apollo/client/react";
import { GET_CATEGORIES } from "../graphql/queries";
import { CREATE_CATEGORY, DELETE_CATEGORY } from "../graphql/mutations";
import type { GetCategoriesResponse, Category } from "../types";

export function useCategories() {
  const { data, loading, error } = useQuery<GetCategoriesResponse>(
    GET_CATEGORIES,
    {
      fetchPolicy: "cache-and-network",
    }
  );

  const [createCategoryMutation] = useMutation(CREATE_CATEGORY, {
    refetchQueries: [{ query: GET_CATEGORIES }],
  });

  const [deleteCategoryMutation] = useMutation(DELETE_CATEGORY, {
    refetchQueries: [{ query: GET_CATEGORIES }],
  });

  const categories: Category[] = data?.categories ?? [];

  const createCategory = (input: { name: string }) =>
    createCategoryMutation({ variables: { input } });

  const deleteCategory = (id: string) =>
    deleteCategoryMutation({ variables: { id } });

  return {
    categories,
    loading,
    error,
    createCategory,
    deleteCategory,
  };
}
