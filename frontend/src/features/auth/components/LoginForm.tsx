import { Mail } from "lucide-react";
import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { Link } from "react-router";

import { Alert } from "../../../shared/components/ui/Alert";
import { Button } from "../../../shared/components/ui/Button";
import { PasswordField } from "../../../shared/components/ui/PasswordField";
import { TextField } from "../../../shared/components/ui/TextField";
import { useAuth } from "../context/AuthContext";
import { parseAuthError } from "../utils/auth-errors";
import { validateLoginForm } from "../utils/auth-validators";
import type { FieldErrors, LoginFormValues } from "../utils/auth-validators";
import { focusField } from "../utils/focus-field";
import { SocialLoginSection } from "./SocialLoginSection";

type LoginField = keyof LoginFormValues;

const FIELD_ORDER: LoginField[] = ["email", "password"];

export function LoginForm() {
  const { login } = useAuth();

  const [values, setValues] = useState<LoginFormValues>({ email: "", password: "" });
  const [fieldErrors, setFieldErrors] = useState<FieldErrors<LoginField>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const field = event.target.name as LoginField;

    setValues((current) => ({ ...current, [field]: event.target.value }));
    // Ao corrigir o campo, o erro dele some
    setFieldErrors((current) => ({ ...current, [field]: undefined }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;

    const form = event.currentTarget;
    const submitted: LoginFormValues = {
      email: values.email.trim(),
      password: values.password,
    };

    const errors = validateLoginForm(submitted);
    setFieldErrors(errors);
    setFormError(null);

    const firstInvalid = FIELD_ORDER.find((field) => errors[field]);
    if (firstInvalid) {
      focusField(form, firstInvalid);
      return;
    }

    setIsSubmitting(true);

    try {
      await login(submitted);
      // Sucesso: o AuthProvider guarda a sessão e o PublicRoute redireciona para a galeria.
    } catch (error) {
      const result = parseAuthError(error);

      setFormError(result.message ?? null);
      setFieldErrors(result.fieldErrors ?? {});
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate aria-busy={isSubmitting} className="space-y-5">
      {formError && <Alert>{formError}</Alert>}

      <TextField
        label="E-mail"
        name="email"
        type="email"
        inputMode="email"
        autoComplete="email"
        placeholder="Digite seu e-mail"
        icon={Mail}
        value={values.email}
        onChange={handleChange}
        error={fieldErrors.email}
      />

      <div>
        <PasswordField
          label="Senha"
          name="password"
          autoComplete="current-password"
          placeholder="Digite sua senha"
          value={values.password}
          onChange={handleChange}
          error={fieldErrors.password}
        />
        <div className="mt-2 flex justify-end">
          <Link
            to="/forgot-password"
            className="rounded text-sm font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            Esqueceu sua senha?
          </Link>
        </div>
      </div>

      <Button type="submit" className="w-full" isLoading={isSubmitting}>
        {isSubmitting ? "Entrando..." : "Entrar"}
      </Button>

      <SocialLoginSection />
    </form>
  );
}
