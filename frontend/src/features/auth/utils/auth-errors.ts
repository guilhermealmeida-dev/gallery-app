import { isAxiosError } from "axios";

import type { ApiErrorBody } from "../types/auth.types";
import { PASSWORD_MIN_LENGTH } from "./auth-validators";

// Resultado já traduzido para o usuário:
// - message: aviso geral do formulário (banner)
// - fieldErrors: erros que pertencem a um campo específico
export interface AuthErrorResult {
  message?: string;
  fieldErrors?: Partial<Record<"name" | "email" | "password", string>>;
}

const GENERIC_MESSAGE = "Algo deu errado. Tente novamente em instantes.";

const FIELD_MESSAGES = {
  name: "Informe seu nome completo.",
  email: "Informe um e-mail válido.",
  password: `A senha deve ter pelo menos ${PASSWORD_MIN_LENGTH} caracteres.`,
} as const;

type MappedField = keyof typeof FIELD_MESSAGES;

function isMappedField(field: string): field is MappedField {
  return field in FIELD_MESSAGES;
}

// Converte um erro do Axios em mensagens amigáveis.
// Usamos o "error.code" do back (e não o status HTTP), porque a documentação
// do Swagger e o comportamento real do back divergem em alguns status.
export function parseAuthError(error: unknown): AuthErrorResult {
  if (!isAxiosError<Partial<ApiErrorBody>>(error)) {
    return { message: GENERIC_MESSAGE };
  }

  // Sem resposta = rede fora do ar, back desligado ou bloqueio de CORS.
  if (!error.response) {
    return {
      message:
        "Não foi possível conectar ao servidor. Verifique sua conexão e tente novamente.",
    };
  }

  const apiError = error.response.data?.error;

  switch (apiError?.code) {
    case "invalid_credentials":
      return { message: "E-mail ou senha incorretos." };

    case "user_not_verified":
      return {
        message:
          "Seu e-mail ainda não foi confirmado. Abra o link que enviamos para a sua caixa de entrada (confira também o spam) e tente entrar novamente.",
      };

    case "email_already_exists":
      return {
        fieldErrors: {
          email: "Este e-mail já está cadastrado. Tente entrar na sua conta.",
        },
      };

    case "schema_validator": {
      const fieldErrors: NonNullable<AuthErrorResult["fieldErrors"]> = {};

      for (const detail of apiError.details ?? []) {
        if (isMappedField(detail.field)) {
          fieldErrors[detail.field] = FIELD_MESSAGES[detail.field];
        }
      }

      if (Object.keys(fieldErrors).length > 0) return { fieldErrors };

      return { message: "Verifique os dados informados e tente novamente." };
    }
  }

  if (error.response.status >= 500) {
    return {
      message:
        "Nosso servidor teve um problema. Tente novamente em alguns instantes.",
    };
  }

  return { message: GENERIC_MESSAGE };
}
