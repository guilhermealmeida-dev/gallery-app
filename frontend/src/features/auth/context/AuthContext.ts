import { createContext, useContext } from "react";
import type { AuthContextValue } from "../types/auth.types";

export const AuthContext = createContext<AuthContextValue | undefined>(
  undefined
);

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth deve ser utilizado dentro de um AuthProvider");
  }

  return context;
}

///mecanismo de compartilhamento.
