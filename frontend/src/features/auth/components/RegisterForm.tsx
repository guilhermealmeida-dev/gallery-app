import { Mail, User } from "lucide-react";
import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";

import { Alert } from "../../../shared/components/ui/Alert";
import { Button } from "../../../shared/components/ui/Button";
import { PasswordField } from "../../../shared/components/ui/PasswordField";
import { TextField } from "../../../shared/components/ui/TextField";
import { register } from "../services/auth.service";
import { parseAuthError } from "../utils/auth-errors";
import {
  PASSWORD_MIN_LENGTH,
  validateRegisterForm,
} from "../utils/auth-validators";
import type { FieldErrors, RegisterFormValues } from "../utils/auth-validators";
import { focusField } from "../utils/focus-field";
import { SocialLoginSection } from "./SocialLoginSection";

type RegisterField = keyof RegisterFormValues;

const FIELD_ORDER: RegisterField[] = [
  "name",
  "email",
  "password",
  "confirmPassword",
  "acceptedTerms",
];

const INITIAL_VALUES: RegisterFormValues = {
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
  acceptedTerms: false,
};

interface RegisterFormProps {
  // Chamado com o e-mail cadastrado quando o back confirma o cadastro
  onSuccess: (email: string) => void;
}

export function RegisterForm({ onSuccess }: RegisterFormProps) {
  const [values, setValues] = useState<RegisterFormValues>(INITIAL_VALUES);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors<RegisterField>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const field = event.target.name as RegisterField;
    const value = event.target.type === "checkbox" ? event.target.checked : event.target.value;

    setValues((current) => ({ ...current, [field]: value }));
    setFieldErrors((current) => ({ ...current, [field]: undefined }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;

    const form = event.currentTarget;
    const submitted: RegisterFormValues = {
      ...values,
      name: values.name.trim(),
      email: values.email.trim(),
    };

    const errors = validateRegisterForm(submitted);
    setFieldErrors(errors);
    setFormError(null);

    const firstInvalid = FIELD_ORDER.find((field) => errors[field]);
    if (firstInvalid) {
      focusField(form, firstInvalid);
      return;
    }

    setIsSubmitting(true);

    try {
      // confirmPassword e acceptedTerms são só do front: o back não recebe esses campos
      await register({
        name: submitted.name,
        email: submitted.email,
        password: submitted.password,
      });

      onSuccess(submitted.email);
    } catch (error) {
      const result = parseAuthError(error);

      setFormError(result.message ?? null);
      setFieldErrors(result.fieldErrors ?? {});

      const serverInvalid = FIELD_ORDER.find((field) => result.fieldErrors?.[field as keyof typeof result.fieldErrors]);
      if (serverInvalid) focusField(form, serverInvalid);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate aria-busy={isSubmitting} className="space-y-5">
      {formError && <Alert>{formError}</Alert>}

      <TextField
        label="Nome completo"
        name="name"
        autoComplete="name"
        placeholder="Digite seu nome completo"
        icon={User}
        value={values.name}
        onChange={handleChange}
        error={fieldErrors.name}
      />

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

      <PasswordField
        label="Senha"
        name="password"
        autoComplete="new-password"
        placeholder="Crie uma senha"
        hint={`Mínimo de ${PASSWORD_MIN_LENGTH} caracteres.`}
        value={values.password}
        onChange={handleChange}
        error={fieldErrors.password}
      />

      <PasswordField
        label="Confirmar senha"
        name="confirmPassword"
        autoComplete="new-password"
        placeholder="Confirme sua senha"
        value={values.confirmPassword}
        onChange={handleChange}
        error={fieldErrors.confirmPassword}
      />

      <div>
        <label className="flex items-start gap-3 text-sm text-foreground">
          <input
            type="checkbox"
            name="acceptedTerms"
            checked={values.acceptedTerms}
            onChange={handleChange}
            aria-invalid={fieldErrors.acceptedTerms ? true : undefined}
            aria-describedby={fieldErrors.acceptedTerms ? "terms-error" : undefined}
            className="mt-0.5 size-4 shrink-0 cursor-pointer rounded accent-primary"
          />
          <span>
            Eu concordo com os <span className="font-medium text-primary">Termos de Uso</span> e{" "}
            <span className="font-medium text-primary">Política de Privacidade</span>
          </span>
        </label>
        {fieldErrors.acceptedTerms && (
          <p id="terms-error" className="mt-1.5 text-sm text-danger">
            {fieldErrors.acceptedTerms}
          </p>
        )}
      </div>

      <Button type="submit" className="w-full" isLoading={isSubmitting}>
        {isSubmitting ? "Criando conta..." : "Criar conta"}
      </Button>

      <SocialLoginSection />
    </form>
  );
}
