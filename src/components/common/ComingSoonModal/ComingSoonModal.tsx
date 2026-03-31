import { useEffect } from "react";
import styles from "./ComingSoonModal.module.css";
import Button from "../Button/Button";

interface ComingSoonModalProps {
  isOpen: boolean;
  onClose: () => void;
  pageName?: string;
  message?: string;
}

const DEFAULT_MESSAGE =
  "Notre équipe travaille activement sur cette fonctionnalité. Elle sera disponible très prochainement. Merci de votre patience !";

export default function ComingSoonModal({
  isOpen,
  onClose,
  pageName,
  message = DEFAULT_MESSAGE,
}: ComingSoonModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className={styles.overlay}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Page en cours de développement"
    >
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.decorTop} aria-hidden="true" />

        <div className={styles.content}>
          <h2 className={styles.title}>
            {pageName ? `"${pageName}"` : "Cette page"} arrive bientôt
          </h2>
          <p className={styles.description}>{message}</p>
        </div>

        <div className={styles.footer}>
          <Button variant="primary" onClick={onClose}>
            Retour
          </Button>
        </div>
      </div>
    </div>
  );
}
