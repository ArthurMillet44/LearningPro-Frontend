import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import styles from "../Button/Button.module.css";

type Variant = "primary" | "outline" | "ghost";
type Size = "sm" | "md" | "lg";

interface LinkButtonProps {
  to: string;
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  className?: string;
}

const LinkButton = ({
  to,
  variant = "primary",
  size = "md",
  children,
  className = "",
}: LinkButtonProps) => (
  <Link
    to={to}
    className={[styles.btn, styles[variant], styles[size], className]
      .filter(Boolean)
      .join(" ")}
  >
    {children}
  </Link>
);

export default LinkButton;
