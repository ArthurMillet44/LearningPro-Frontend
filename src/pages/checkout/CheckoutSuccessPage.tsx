import { useSearchParams } from "react-router-dom";
import { Check } from "lucide-react";
import Button from "../../components/common/Button/Button";
import LinkButton from "../../components/common/LinkButton/LinkButton";
import styles from "./CheckoutFeedback.module.css";

export default function CheckoutSuccessPage() {
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get("session_id");

  const moodleUrl = import.meta.env.VITE_MOODLE_BASE_URL || "https://moodle.learningpro.fr";

  // Raccourcir le session_id pour l'affichage
  const displayId = sessionId 
    ? `${sessionId.substring(0, 10)}...${sessionId.substring(sessionId.length - 8)}` 
    : "Non disponible";

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <div className={`${styles.iconWrapper} ${styles.successIcon}`}>
          <Check size={40} strokeWidth={3} />
        </div>

        <h1 className={styles.title}>Paiement réussi !</h1>
        <p className={styles.description}>
          Merci pour votre confiance. Votre paiement a été traité avec succès par Stripe. 
          Votre inscription à la formation sur notre plateforme Moodle est en cours d'activation.
        </p>

        <div className={styles.details}>
          <h2 className={styles.detailsTitle}>Détails de la transaction</h2>
          <ul className={styles.detailsList}>
            <li className={styles.detailsItem}>
              <span className={styles.detailsLabel}>Référence</span>
              <span className={styles.detailsValue} title={sessionId || ""}>{displayId}</span>
            </li>
            <li className={styles.detailsItem}>
              <span className={styles.detailsLabel}>Moyen de paiement</span>
              <span className={styles.detailsValue}>Stripe (Carte bancaire)</span>
            </li>
            <li className={styles.detailsItem}>
              <span className={styles.detailsLabel}>Statut</span>
              <span className={styles.detailsValue} style={{ color: "rgb(34, 197, 94)", fontWeight: 600 }}>
                En cours de traitement
              </span>
            </li>
          </ul>
        </div>

        <div className={styles.actions}>
          <a href={moodleUrl} target="_blank" rel="noopener noreferrer" style={{ flex: 1, display: "flex" }}>
            <Button variant="primary" fullWidth>
              Accéder à Moodle
            </Button>
          </a>
          <LinkButton to="/profile" variant="outline">
            Mon profil
          </LinkButton>
        </div>
      </div>
    </div>
  );
}
