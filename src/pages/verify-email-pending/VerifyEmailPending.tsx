import type { FC } from "react";
import { Fragment, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Mail, Check } from "lucide-react";
import AuthLayout from "../../components/common/AuthLayout/AuthLayout";
import Button from "../../components/common/Button/Button";
import { Alert } from "../../components/common/Alert/Alert";
import styles from "./VerifyEmailPending.module.css";

const SUCCESS_RESET_TIME = 5000;

interface VerifyEmailPendingProps {
  email?: string;
  onResendEmail?: () => Promise<void>;
}

const maskEmail = (email: string): string => {
  const parts = email.split("@");
  if (parts.length !== 2) return email;
  const [local, domain] = parts;
  const masked =
    local.length > 2
      ? local[0] + "*".repeat(local.length - 2) + local[local.length - 1]
      : local;
  return `${masked}@${domain}`;
};

const steps = [
  "Consultez votre boîte email (ou dossier spam)",
  "Cliquez sur le lien de vérification",
  "Votre compte sera automatiquement activé",
];

const LeftContent = () => (
  <div className={styles.leftContent}>
    <p className={styles.eyebrow}>Vérification</p>
    <h1 className={styles.title}>
      Vérifiez votre email pour activer votre compte.
    </h1>
    <p className={styles.subtitle}>
      Un email de vérification vous a été envoyé. Cliquez sur le lien
      pour finaliser votre inscription.
    </p>
  </div>
);

const VerifyEmailPending: FC<VerifyEmailPendingProps> = ({
  email = "votre@email.com",
  onResendEmail,
}) => {
  const [isLoading, setIsLoading] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isSent) return;
    const timer = setTimeout(() => setIsSent(false), SUCCESS_RESET_TIME);
    return () => clearTimeout(timer);
  }, [isSent]);

  const handleResend = async () => {
    if (!onResendEmail) return;
    try {
      setIsLoading(true);
      setError(null);
      await onResendEmail();
      setIsSent(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Une erreur est survenue. Veuillez réessayer.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Fragment>
      <AuthLayout left={<LeftContent />}>
        <div className={styles.iconBox}>
          <Mail size={24} />
        </div>

        <h2 className={styles.cardTitle}>Email de vérification envoyé</h2>
        <p className={styles.cardSubtitle}>
          Un lien a été envoyé à{" "}
          <strong className={styles.maskedEmail}>{maskEmail(email)}</strong>
        </p>

        <ul className={styles.stepsList}>
          {steps.map((s) => (
            <li key={s} className={styles.step}>
              <span className={styles.stepIcon}><Check size={13} /></span>
              {s}
            </li>
          ))}
        </ul>

        {error && (
          <div className={styles.alertWrapper}>
            <Alert type="error" message={error} onClose={() => setError(null)} />
          </div>
        )}

        {isSent && (
          <div className={styles.successBanner}>Email renvoyé avec succès !</div>
        )}

        <div className={styles.resendSection}>
          <p className={styles.resendLabel}>Vous n'avez pas reçu l'email ?</p>
          <Button
            type="button"
            variant="outline"
            size="lg"
            fullWidth
            isLoading={isLoading}
            disabled={isLoading || isSent}
            onClick={handleResend}
          >
            {isLoading ? "Envoi en cours…" : "Renvoyer l'email"}
          </Button>
        </div>

        <div className={styles.resendHints}>
          <p className={styles.hint}>Le lien expire après 24 heures.</p>
        </div>

        <div className={styles.footer}>
          <span className={styles.footerText}>Déjà vérifié ?</span>
          <Link to="/login" className={styles.footerLink}>Se connecter</Link>
        </div>
      </AuthLayout>
    </Fragment>
  );
};

export default VerifyEmailPending;
