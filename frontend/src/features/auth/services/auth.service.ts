import { api } from "../../../shared/services/api";

import type {
  AuthUser,
  LoginRequest,
  LoginResponse,
  RegisterRequest,
  RegisterResponse,
} from "../types/auth.types";

export async function login(data: LoginRequest): Promise<LoginResponse> {
  const response = await api.post<LoginResponse>("/auth/login", data);

  return response.data;
}

export async function getCurrentUser(): Promise<AuthUser> {
  const response = await api.get<AuthUser>("/user/me");

  return response.data;
}

export async function register(
  data: RegisterRequest,
): Promise<RegisterResponse> {
  // O back recebe multipart/form-data (campo opcional "avatar" via multer).
  const formData = new FormData();
  formData.append("name", data.name);
  formData.append("email", data.email);
  formData.append("password", data.password);

  if (data.avatar) {
    formData.append("avatar", data.avatar);
  }

  // A instância "api" tem Content-Type JSON por padrão. Com FormData o axios
  // converteria tudo para JSON e o avatar se perderia — por isso sobrescrevemos
  // aqui. O navegador completa o "boundary" do multipart sozinho.
  const response = await api.post<RegisterResponse>("/auth/register", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

  return response.data;
}
