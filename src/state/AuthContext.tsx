import { useQuery, useQueryClient } from "@tanstack/react-query";
import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { api } from "../api";
import type { Client } from "../types";
import { useToast } from "./Toasts";

export type AuthMode = "login" | "register";

interface SignInValues {
  name: string;
  email: string;
  password: string;
}

interface AuthContextValue {
  user: Client | null;
  isLoading: boolean;
  authOpen: boolean;
  mode: AuthMode;
  openAuth: (mode?: AuthMode) => void;
  setMode: (mode: AuthMode) => void;
  closeAuth: () => void;
  login: (values: SignInValues) => Promise<void>;
  register: (values: SignInValues) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const queryClient = useQueryClient();
  const { notify } = useToast();
  const [authOpen, setAuthOpen] = useState(false);
  const [mode, setMode] = useState<AuthMode>("login");

  const query = useQuery({
    queryKey: ["me"],
    queryFn: api.me,
  });

  const openAuth = useCallback((next: AuthMode = "login") => {
    setMode(next);
    setAuthOpen(true);
  }, []);

  const closeAuth = useCallback(() => setAuthOpen(false), []);

  const authenticate = useCallback(
    async (client: Client, message: string) => {
      queryClient.setQueryData(["me"], client);
      queryClient.removeQueries({ queryKey: ["favorites"] });
      setAuthOpen(false);
      notify("ok", message);
    },
    [notify, queryClient],
  );

  const login = useCallback(
    async (values: SignInValues) => {
      const client = await api.login({ email: values.email, password: values.password });
      await authenticate(client, `Bem-vindo de volta, ${client.name.split(" ")[0]}!`);
    },
    [authenticate],
  );

  const register = useCallback(
    async (values: SignInValues) => {
      const client = await api.register({
        name: values.name,
        email: values.email,
        password: values.password,
      });
      await authenticate(client, `Conta criada. Bem-vindo ao Armazém Norte, ${client.name.split(" ")[0]}!`);
    },
    [authenticate],
  );

  const logout = useCallback(async () => {
    try {
      await api.logout();
    } catch {
      // A sessão local é encerrada mesmo se o servidor não responder.
    }
    queryClient.setQueryData(["me"], null);
    queryClient.removeQueries({ queryKey: ["favorites"] });
    notify("info", "Você saiu da sua conta.");
  }, [notify, queryClient]);

  const value = useMemo(
    () => ({
      user: query.data ?? null,
      isLoading: query.isLoading,
      authOpen,
      mode,
      openAuth,
      setMode,
      closeAuth,
      login,
      register,
      logout,
    }),
    [query.data, query.isLoading, authOpen, mode, openAuth, closeAuth, login, register, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth precisa estar dentro de AuthProvider");
  return context;
}
