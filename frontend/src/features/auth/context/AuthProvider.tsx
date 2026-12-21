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
    setIsLoading(true);

    try {
      const response = await loginService(data);

      localStorage.setItem("picnest_token", response.token);

      setUser(response.user);
    } finally {
      setIsLoading(false);
    }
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
