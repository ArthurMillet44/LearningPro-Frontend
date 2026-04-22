import type { FC } from "react";
import { Link } from "react-router-dom";
import { ShoppingBag, CheckCircle2 } from "lucide-react";
import Button from "../../common/Button/Button";
import styles from "./PurchaseCard.module.css";

interface PurchaseCardProps {
  price: string;
  onInscription: () => void;
}

const PurchaseCard: FC<PurchaseCardProps> = ({ price, onInscription }) => (
  <div className={styles.card}>
    <p className={styles.from}>À partir de</p>
    <p className={styles.price}>{price} €</p>
    <p className={styles.sub}>TVA non applicable</p>

    <Button
      variant="primary"
      size="lg"
      fullWidth
      className={styles.btn}
      onClick={onInscription}
    >
      <ShoppingBag size={16} />
      S'inscrire à la formation
    </Button>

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
