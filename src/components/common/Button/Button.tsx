import type { ButtonHTMLAttributes, ReactNode } from "react";
import styles from "./Button.module.css";

type Variant = "primary" | "outline" | "ghost" | "secondary";
type Size = "sm" | "md" | "lg" | "small" | "medium" | "large";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  isLoading?: boolean;
  fullWidth?: boolean;
  children: ReactNode;
}

const VARIANT_MAP: Record<Variant, "primary" | "outline" | "ghost"> = {
  primary: "primary",
  outline: "outline",
  ghost: "ghost",
  secondary: "outline",
};

const SIZE_MAP: Record<Size, "sm" | "md" | "lg"> = {
  sm: "sm", small: "sm",
  md: "md", medium: "md",
  lg: "lg", large: "lg",
};

const Button = ({
  variant = "primary",
  size = "md",
  isLoading = false,
  fullWidth = false,
  disabled,
  className = "",
  children,
  ...props
}: ButtonProps) => {
  const resolvedVariant = VARIANT_MAP[variant];
  const resolvedSize = SIZE_MAP[size];

  return (
    <button
      {...props}
      disabled={disabled || isLoading}
      aria-busy={isLoading}
      className={[
        styles.btn,
        styles[resolvedVariant],
        styles[resolvedSize],
        fullWidth ? styles.fullWidth : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {isLoading ? <span className={styles.spinner} aria-hidden="true" /> : null}
      {children}
    </button>
  );
};

export default Button;
