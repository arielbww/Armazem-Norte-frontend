import type { Client, ClientInput, Credentials, FieldIssue, Favorite, Product } from "./types";

const PRODUCTION_API_URL = "https://armazem-norte-backend.arielnunes124.workers.dev";
const LOCAL_API_URL = "http://localhost:8787";

const BASE_URL = (import.meta.env.PROD ? PRODUCTION_API_URL : import.meta.env.VITE_API_URL ?? LOCAL_API_URL).replace(
  /\/$/,
  "",
);

export class ApiError extends Error {
  constructor(
    public readonly status: number,
    message: string,
    public readonly issues: FieldIssue[] = [],
  ) {
    super(message);
    this.name = "ApiError";
  }
}

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${BASE_URL}${path}`, {
      ...init,
      credentials: "include",
      headers: init.body ? { "Content-Type": "application/json" } : undefined,
    });
  } catch {
    throw new ApiError(0, "Não foi possível falar com o servidor. Confira a conexão e tente de novo.");
  }

  if (response.status === 204) return undefined as T;

  const data = (await response.json().catch(() => null)) as {
    error?: { message?: string; details?: FieldIssue[] };
  } | null;

  if (!response.ok) {
    throw new ApiError(
      response.status,
      data?.error?.message ?? "Algo deu errado. Tente de novo em instantes.",
      Array.isArray(data?.error?.details) ? data.error.details : [],
    );
  }
  return data as T;
}

const json = (method: string, body: unknown): RequestInit => ({ method, body: JSON.stringify(body) });

export const api = {
  // Sessão do comprador
  me: () => request<Client>("/auth/me"),
  register: (input: Required<ClientInput>) => request<Client>("/auth/register", json("POST", input)),
  login: (input: Credentials) => request<Client>("/auth/login", json("POST", input)),
  logout: () => request<void>("/auth/logout", { method: "POST" }),
  updateMe: (input: ClientInput) => request<Client>("/auth/me", json("PUT", input)),
  deleteMe: () => request<void>("/auth/me", { method: "DELETE" }),

  // Catálogo
  listProducts: (category?: string) =>
    request<Product[]>(category ? `/products?category=${encodeURIComponent(category)}` : "/products"),
  getProduct: (id: number) => request<Product>(`/products/${id}`),
  listCategories: () => request<string[]>("/categories"),

  // Lista de desejos da sessão atual
  listFavorites: () => request<Favorite[]>("/favorites"),
  addFavorite: (productId: number) => request<Favorite>("/favorites", json("POST", { product_id: productId })),
  removeFavorite: (productId: number) => request<void>(`/favorites/${productId}`, { method: "DELETE" }),
};
