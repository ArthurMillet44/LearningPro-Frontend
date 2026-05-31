import { X } from "lucide-react";
import LinkButton from "../../components/common/LinkButton/LinkButton";
import styles from "./CheckoutFeedback.module.css";

export default function CheckoutCancelPage() {
  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <div className={`${styles.iconWrapper} ${styles.cancelIcon}`}>
          <X size={40} strokeWidth={3} />
        </div>

        <h1 className={styles.title}>Paiement annulé</h1>
        <p className={styles.description}>
          L'opération de paiement a été annulée. Aucune somme n'a été prélevée sur votre compte bancaire.
          Si vous avez rencontré un problème technique ou si vous avez des questions sur nos formations, notre équipe est à votre disposition.
        </p>

        <div className={styles.actions}>
          <LinkButton to="/formations" variant="primary">
            Voir les formations
          </LinkButton>
          <LinkButton to="/contact" variant="outline">
            Contacter le support
          </LinkButton>
        </div>
      </div>
    </div>
  );
}
