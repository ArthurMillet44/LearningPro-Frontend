import type { FC } from "react";
import { Link } from "react-router-dom";
import { MailCheck, Check } from "lucide-react";
import AuthLayout from "../../components/common/AuthLayout/AuthLayout";
import LinkButton from "../../components/common/LinkButton/LinkButton";
import styles from "./EmailVerification.module.css";

const steps = [
  "Connectez-vous à votre espace personnel",
  "Accédez à votre catalogue de formations",
  "Suivez votre progression en temps réel",
];

const LeftContent = () => (
  <div className={styles.leftContent}>
    <p className={styles.eyebrow}>Vérification</p>
    <h1 className={styles.title}>Votre compte est maintenant actif.</h1>
    <p className={styles.subtitle}>
      Le lien de vérification a bien été validé. Vous pouvez maintenant
      accéder à l'ensemble de vos formations.
    </p>
  </div>
);

const EmailVerification: FC = () => (
  <AuthLayout left={<LeftContent />}>
    <div className={styles.iconBox}>
      <MailCheck size={24} />
    </div>

    <h2 className={styles.cardTitle}>Email vérifié !</h2>
    <p className={styles.cardSubtitle}>Votre compte est actif et prêt à l'emploi.</p>

    <ul className={styles.stepsList}>
      {steps.map((s) => (
        <li key={s} className={styles.step}>
          <span className={styles.stepIcon}><Check size={13} /></span>
          {s}
        </li>
      ))}
    </ul>

    <div className={styles.actions}>
      <LinkButton to="/login" variant="primary" size="lg" className={styles.fullWidth}>
        Se connecter
      </LinkButton>
      <Link to="/" className={styles.homeLink}>Retour à l'accueil</Link>
    </div>

    <div className={styles.footer}>
      <span className={styles.footerText}>Des questions ?</span>
      <Link to="/contact" className={styles.footerLink}>Nous contacter</Link>
    </div>
  </AuthLayout>
);

export default EmailVerification;
