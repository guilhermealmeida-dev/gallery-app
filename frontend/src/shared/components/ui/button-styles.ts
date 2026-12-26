// Estilos de botão do Design System. Ficam num arquivo separado para poder
// ser reutilizados tanto em <button> (Button.tsx) quanto em <Link> (ex.: "Ir para o login").
export type ButtonVariant = "primary" | "secondary";

const BASE =
  "inline-flex h-12 items-center justify-center gap-2 rounded-xl px-6 text-base font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60";

const VARIANTS: Record<ButtonVariant, string> = {
  primary: "bg-primary text-white shadow-sm hover:bg-primary/90",
  secondary: "border border-border bg-surface text-foreground hover:bg-background",
};

export function buttonStyles(variant: ButtonVariant = "primary"): string {
  return `${BASE} ${VARIANTS[variant]}`;
}
