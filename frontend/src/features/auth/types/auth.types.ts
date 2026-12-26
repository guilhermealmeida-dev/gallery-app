export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  user: {
    id: string;
    name: string;
    email: string;
  };
}

export interface AuthUser {
  id: string;
  name: string;
  email: string;
}

export interface AuthContextValue {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (data: LoginRequest) => Promise<void>;
  logout: () => void;
}

// Cadastro — contrato real do back (POST /auth/register, multipart/form-data)
export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
  avatar?: File; // opcional no back (PNG ou JPEG)
}

export interface RegisterResponse {
  message: string;
}

// Formato padrão de erro devolvido pelo back: { error: { code, message, details } }
export interface ApiErrorDetail {
  field: string;
  message: string;
  code: string;
}

export interface ApiErrorBody {
  error: {
    code: string;
    message: string;
    details?: ApiErrorDetail[] | null;
  };
}
