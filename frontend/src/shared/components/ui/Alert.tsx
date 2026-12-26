import { CircleAlert, CircleCheck } from "lucide-react";
import type { ReactNode } from "react";

interface AlertProps {
  variant?: "error" | "success";
  children: ReactNode;
}

// O texto fica na cor padrão (contraste) e o estado é indicado por ícone + borda,
// para não depender só de cor.
export function Alert({ variant = "error", children }: AlertProps) {
  const isError = variant === "error";
  const Icon = isError ? CircleAlert : CircleCheck;

  return (
    <div
      role={isError ? "alert" : "status"}
      className={`flex gap-3 rounded-xl border p-4 text-sm text-foreground ${
        isError ? "border-danger/30 bg-danger/10" : "border-success/30 bg-success/10"
      }`}
    >
      <Icon
        aria-hidden="true"
        className={`mt-0.5 size-5 shrink-0 ${isError ? "text-danger" : "text-success"}`}
      />
      <p>{children}</p>
    </div>
  );
}
