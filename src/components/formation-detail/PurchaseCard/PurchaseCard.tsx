import type { FC } from "react";
import { Link } from "react-router-dom";
import { ShoppingBag, CheckCircle2 } from "lucide-react";
import Button from "../../common/Button/Button";
import styles from "./PurchaseCard.module.css";

interface PurchaseCardProps {
  price: string | number;
  onInscription?: () => void;
  actionLabel?: string;
}

const PurchaseCard: FC<PurchaseCardProps> = ({
  price,
  onInscription,
  actionLabel = "S'inscrire à la formation",
}) => (
  <div className={styles.card}>
    <p className={styles.from}>À partir de</p>
    <p className={styles.price}>{price} €</p>
    <p className={styles.sub}>TVA non applicable</p>

    {onInscription && (
      <Button
        variant="primary"
        size="lg"
        fullWidth
        className={styles.btn}
        onClick={onInscription}
      >
        <ShoppingBag size={16} />
        {actionLabel}
      </Button>
    )}

    <Link to="/contact" className={styles.quote}>
      Demander un devis
    </Link>

    <ul className={styles.trustList}>
      <li className={styles.trustItem}>
        <CheckCircle2 size={16} className={styles.trustIcon} />
        Paiement 100&nbsp;% sécurisé
      </li>
      <li className={styles.trustItem}>
        <CheckCircle2 size={16} className={styles.trustIcon} />
        Satisfaction garantie
      </li>
    </ul>
  </div>
);

export default PurchaseCard;
