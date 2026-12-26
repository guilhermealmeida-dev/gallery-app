import { useEffect, useState } from "react";
import type { ReactNode } from "react";

import { AuthContext } from "./AuthContext";
import {
  getCurrentUser,
  login as loginService,
} from "../services/auth.service";

import type {
  AuthUser,
  LoginRequest,
} from "../types/auth.types";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const isAuthenticated = user !== null;

  useEffect(() => {
    async function restoreSession() {
      const token = localStorage.getItem("picnest_token");

      if (!token) {
        setIsLoading(false);
        return;
      }

      try {
        const currentUser = await getCurrentUser();
        setUser(currentUser);
      } catch {
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    }

    restoreSession();
  }, []);

  async function handleLogin(data: LoginRequest): Promise<void> {
    // Não ligamos o isLoading global aqui: ele significa "restaurando a sessão".
    // Se ligasse, o PublicRoute trocaria a página por "Carregando..." durante o
    // login, desmontando o formulário (e perdendo os campos e a mensagem de erro).
    // O estado de "enviando" fica no próprio formulário.
    const response = await loginService(data);

    localStorage.setItem("picnest_token", response.token);

    setUser(response.user);
  }

  function handleLogout(): void {
    localStorage.removeItem("picnest_token");
    setUser(null);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        isLoading,
        login: handleLogin,
        logout: handleLogout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

///gerenciamento e disponibilização do estado.
