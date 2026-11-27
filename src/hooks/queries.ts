import { useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "../api";
import type { Product } from "../types";

export const useCategories = () =>
  useQuery({ queryKey: ["categories"], queryFn: api.listCategories, staleTime: 5 * 60_000 });

export const useProducts = (category?: string) =>
  useQuery({
    queryKey: ["products", category ?? "todos"],
    queryFn: () => api.listProducts(category),
    staleTime: 5 * 60_000,
  });

export function useProduct(id: number | null) {
  const queryClient = useQueryClient();
  return useQuery({
    queryKey: ["product", id],
    queryFn: () => api.getProduct(id as number),
    enabled: id !== null,
    staleTime: 5 * 60_000,
    placeholderData: () => {
      for (const [, list] of queryClient.getQueriesData<Product[]>({ queryKey: ["products"] })) {
        const found = list?.find((product) => product.id === id);
        if (found) return found;
      }
      return undefined;
    },
  });
}
