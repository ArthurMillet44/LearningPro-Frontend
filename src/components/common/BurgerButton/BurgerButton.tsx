/**
 * Composant BurgerButton
 * Bouton pour ouvrir/fermer le menu burger sur mobile
 */
import type { FC } from "react";
import styles from "./BurgerButton.module.css";

interface BurgerButtonProps {
  /** État d'ouverture du menu */
  isOpen: boolean;
  /** Fonction appelée au clic */
  onClick: () => void;
  /** Label pour l'accessibilité */
  ariaLabel?: string;
  /** Classe CSS supplémentaire */
  className?: string;
}

/**
 * Bouton burger pour menu mobile
 */
const BurgerButton: FC<BurgerButtonProps> = ({
  isOpen,
  onClick,
  ariaLabel,
  className = "",
}) => {
  const defaultLabel = isOpen ? "Fermer le menu" : "Ouvrir le menu";

  return (
    <button
      className={`${styles.burger} ${className}`}
      onClick={onClick}
      aria-label={ariaLabel || defaultLabel}
      aria-expanded={isOpen}
      type="button"
    >
      {isOpen ? "✕" : "☰"}
    </button>
  );
};

export default BurgerButton;
