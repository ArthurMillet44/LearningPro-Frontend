import { useEffect, useState, type FC } from "react";
import { CheckCircle2, XCircle, AlertTriangle, Info, X } from "lucide-react";
import styles from "./Alert.module.css";

export interface AlertProps {
  type: "info" | "success" | "warning" | "error";
  message: string;
  onClose?: () => void;
  autoCloseDuration?: number;
  className?: string;
}

const ICONS = {
  success: CheckCircle2,
  error:   XCircle,
  warning: AlertTriangle,
  info:    Info,
} as const;

export const Alert: FC<AlertProps> = ({
  type,
  message,
  onClose,
  autoCloseDuration,
  className = "",
}) => {
  const [visible, setVisible] = useState(true);
  const Icon = ICONS[type];

  useEffect(() => {
    if (!autoCloseDuration) return;
    const t = setTimeout(() => {
      setVisible(false);
      setTimeout(() => onClose?.(), 300);
    }, autoCloseDuration);
    return () => clearTimeout(t);
  }, [autoCloseDuration, onClose]);

  const handleClose = () => {
    setVisible(false);
    setTimeout(() => onClose?.(), 300);
  };

  if (!visible) return null;

  return (
    <div
      className={`${styles.alert} ${styles[type]} ${className}`}
      role="alert"
      aria-live={type === "error" || type === "warning" ? "assertive" : "polite"}
      aria-atomic="true"
    >
      <p className={styles.message}>{message}</p>
      {onClose && (
        <button
          type="button"
          className={styles.closeBtn}
          onClick={handleClose}
          aria-label="Fermer"
        >
          <X size={14} />
        </button>
      )}
    </div>
  );
};
