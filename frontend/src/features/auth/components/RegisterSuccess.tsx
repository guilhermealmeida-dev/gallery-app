import { MailCheck } from "lucide-react";
import { useEffect, useRef } from "react";
import { Link } from "react-router";

import { buttonStyles } from "../../../shared/components/ui/button-styles";

interface RegisterSuccessProps {
  email: string;
}

// Mostrada depois que o back aceita o cadastro: a conta só funciona
// depois que o usuário clica no link de confirmação enviado por e-mail.
export function RegisterSuccess({ email }: RegisterSuccessProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  // Leva o foco para o título, para leitores de tela anunciarem a mudança de tela
  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  return (
    <div className="text-center">
      <span
        aria-hidden="true"
        className="mx-auto flex size-20 items-center justify-center rounded-full bg-success/10 text-success"
      >
        <MailCheck className="size-9" />
      </span>

      <h1
        ref={headingRef}
        tabIndex={-1}
        className="mt-6 text-3xl font-bold tracking-tight text-foreground focus:outline-none"
      >
        Verifique seu e-mail
      </h1>

      <p className="mt-3 text-base text-muted">
        Enviamos um link de confirmação para{" "}
        <strong className="break-all font-semibold text-foreground">{email}</strong>. Clique nele
        para ativar sua conta e depois faça login.
      </p>
      <p className="mt-2 text-sm text-muted">
        Não encontrou? Confira também a pasta de spam.
      </p>

      <Link to="/login" className={`${buttonStyles("primary")} mt-8 w-full`}>
        Ir para o login
      </Link>
    </div>
  );
}
