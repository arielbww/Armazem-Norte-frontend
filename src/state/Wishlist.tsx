import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createContext, useCallback, useContext, useMemo, type ReactNode } from "react";
import { ApiError, api } from "../api";
import type { Favorite, Product } from "../types";
import { useAuth } from "./AuthContext";
import { useToast } from "./Toasts";

interface WishlistValue {
  favorites: Favorite[];
  savedIds: Set<number>;
  isLoading: boolean;
  isError: boolean;
  error: Error | null;
  refetch: () => void;
  isBusy: (productId: number) => boolean;
  toggle: (product: Pick<Product, "id" | "title">) => void;
  remove: (productId: number, title?: string) => void;
}

const WishlistContext = createContext<WishlistValue | null>(null);

export function WishlistProvider({ children }: { children: ReactNode }) {
  const { user, openAuth } = useAuth();
  const { notify } = useToast();
  const queryClient = useQueryClient();
  const key = ["favorites"] as const;

  const query = useQuery({
    queryKey: key,
    queryFn: api.listFavorites,
    enabled: user !== null,
  });

  const add = useMutation({
    mutationFn: ({ productId }: { productId: number; title: string }) => api.addFavorite(productId),
    onSuccess: (created, variables) => {
      queryClient.setQueryData<Favorite[]>(key, (current) => [created, ...(current ?? [])]);
      notify("ok", `${variables.title} entrou na sua lista de desejos.`);
    },
    onError: (error, variables) => {
      if (error instanceof ApiError && error.status === 401) {
        openAuth("login");
        notify("info", "Entre na sua conta para guardar seus favoritos.");
        return;
      }
      if (error instanceof ApiError && error.status === 409) {
        notify("info", `${variables.title} já está na sua lista de desejos.`);
        void queryClient.invalidateQueries({ queryKey: key });
        return;
      }
      notify("erro", error.message);
    },
  });

  const removal = useMutation({
    mutationFn: ({ productId }: { productId: number; title?: string }) => api.removeFavorite(productId),
    onMutate: async ({ productId }) => {
      await queryClient.cancelQueries({ queryKey: key });
      const previous = queryClient.getQueryData<Favorite[]>(key);
      queryClient.setQueryData<Favorite[]>(key, (current) =>
        (current ?? []).filter((item) => item.product_id !== productId),
      );
      return { previous };
    },
    onError: (error, _variables, context) => {
      queryClient.setQueryData(key, context?.previous);
      notify("erro", error.message);
    },
    onSuccess: (_data, variables) => {
      notify("ok", `${variables.title ?? "O produto"} saiu da lista de desejos.`);
    },
  });

  const favorites = useMemo(() => query.data ?? [], [query.data]);
  const savedIds = useMemo(() => new Set(favorites.map((item) => item.product_id)), [favorites]);

  const isBusy = useCallback(
    (productId: number) =>
      (add.isPending && add.variables?.productId === productId) ||
      (removal.isPending && removal.variables?.productId === productId),
    [add.isPending, add.variables, removal.isPending, removal.variables],
  );

  const remove = useCallback(
    (productId: number, title?: string) => removal.mutate({ productId, title }),
    [removal],
  );

  const toggle = useCallback(
    (product: Pick<Product, "id" | "title">) => {
      if (user === null) {
        notify("info", "Entre na sua conta para guardar seus favoritos.");
        openAuth("login");
        return;
      }
      if (savedIds.has(product.id)) remove(product.id, product.title);
      else add.mutate({ productId: product.id, title: product.title });
    },
    [user, notify, openAuth, savedIds, remove, add],
  );

  const value: WishlistValue = {
    favorites,
    savedIds,
    isLoading: user !== null && query.isLoading,
    isError: user !== null && query.isError,
    error: query.error,
    refetch: () => void query.refetch(),
    isBusy,
    toggle,
    remove,
  };

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export function useWishlist(): WishlistValue {
  const context = useContext(WishlistContext);
  if (!context) throw new Error("useWishlist precisa estar dentro de WishlistProvider");
  return context;
}
