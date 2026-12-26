import type { ReactNode } from "react";

import { Logo } from "../../../shared/components/Logo";

interface AuthSplitLayoutProps {
  // Painel visual da esquerda (somente em telas grandes)
  showcase: ReactNode;
  // Link do canto superior direito (ex.: "Já tem uma conta? Entrar")
  topLink: ReactNode;
  children: ReactNode;
}

// Estrutura comum de Login e Cadastro: painel visual + coluna do formulário.
// Abaixo de 1024px o painel some e só o formulário aparece.
export function AuthSplitLayout({ showcase, topLink, children }: AuthSplitLayoutProps) {
  return (
    <div className="min-h-dvh bg-surface lg:grid lg:grid-cols-12">
      <aside className="hidden lg:sticky lg:top-0 lg:col-span-5 lg:block lg:h-dvh lg:self-start">
        {showcase}
      </aside>

      <div className="flex min-h-dvh flex-col lg:col-span-7">
        <header className="flex items-center justify-between gap-4 px-6 py-6 sm:px-10 lg:px-14">
          <Logo />
          <p className="text-sm text-muted">{topLink}</p>
        </header>

        <main className="flex flex-1 items-center justify-center px-6 pb-12 sm:px-10 lg:px-14">
          <div className="w-full max-w-md">{children}</div>
        </main>
      </div>
    </div>
  );
}
