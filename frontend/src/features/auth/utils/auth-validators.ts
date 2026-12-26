// Validações de Login e Cadastro.
// Espelham as regras REAIS do back (backend/src/schemas/auth-schema.ts):
//   - email: z.email()
//   - password: z.string().min(6)
// O back continua sendo a autoridade final; aqui só damos retorno rápido ao usuário.

export const PASSWORD_MIN_LENGTH = 6;

// Mesma expressão que o z.email() do Zod 4 usa no back.
const EMAIL_REGEX =
  /^(?:[A-Za-z0-9_'+-]+\.)*[A-Za-z0-9_'+-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9-]*\.)+[A-Za-z]{2,}$/;

export type FieldErrors<TField extends string> = Partial<Record<TField, string>>;

export interface LoginFormValues {
  email: string;
  password: string;
}

export interface RegisterFormValues {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  acceptedTerms: boolean;
}

function validateEmail(email: string): string | undefined {
  if (email.trim() === "") return "Informe seu e-mail.";
  if (!EMAIL_REGEX.test(email.trim())) return "Informe um e-mail válido.";
  return undefined;
}

function validatePassword(password: string): string | undefined {
  if (password === "") return "Informe sua senha.";
  if (password.length < PASSWORD_MIN_LENGTH) {
    return `A senha deve ter pelo menos ${PASSWORD_MIN_LENGTH} caracteres.`;
  }
  return undefined;
}

export function validateLoginForm(
  values: LoginFormValues,
): FieldErrors<keyof LoginFormValues> {
  const errors: FieldErrors<keyof LoginFormValues> = {};

  const emailError = validateEmail(values.email);
  if (emailError) errors.email = emailError;

  const passwordError = validatePassword(values.password);
  if (passwordError) errors.password = passwordError;

  return errors;
}

export function validateRegisterForm(
  values: RegisterFormValues,
): FieldErrors<keyof RegisterFormValues> {
  const errors: FieldErrors<keyof RegisterFormValues> = {};

  if (values.name.trim() === "") errors.name = "Informe seu nome completo.";

  const emailError = validateEmail(values.email);
  if (emailError) errors.email = emailError;

  if (values.password === "") {
    errors.password = "Crie uma senha.";
  } else if (values.password.length < PASSWORD_MIN_LENGTH) {
    errors.password = `A senha deve ter pelo menos ${PASSWORD_MIN_LENGTH} caracteres.`;
  }

  if (values.confirmPassword === "") {
    errors.confirmPassword = "Confirme sua senha.";
  } else if (values.confirmPassword !== values.password) {
    errors.confirmPassword = "As senhas não coincidem.";
  }

  if (!values.acceptedTerms) {
    errors.acceptedTerms =
      "Você precisa aceitar os Termos de Uso e a Política de Privacidade.";
  }

  return errors;
}
