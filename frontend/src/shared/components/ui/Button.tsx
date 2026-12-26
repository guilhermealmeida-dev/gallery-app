import { LoaderCircle } from "lucide-react";
import type { ButtonHTMLAttributes } from "react";

import { buttonStyles } from "./button-styles";
import type { ButtonVariant } from "./button-styles";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  isLoading?: boolean;
}

export function Button({
  variant = "primary",
  isLoading = false,
  disabled,
  type = "button",
  className,
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      aria-busy={isLoading || undefined}
      className={`${buttonStyles(variant)} ${className ?? ""}`}
      {...rest}
    >
      {isLoading && (
        <LoaderCircle aria-hidden="true" className="size-5 animate-spin" />
      )}
      {children}
    </button>
  );
}
