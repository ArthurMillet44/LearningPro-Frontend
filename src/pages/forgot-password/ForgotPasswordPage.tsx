import { useState } from "react";
import { Link } from "react-router-dom";
import { MailCheck } from "lucide-react";
import { useForgotPassword } from "../../hooks/useForgotPassword";
import AuthLayout from "../../components/common/AuthLayout/AuthLayout";
import Button from "../../components/common/Button/Button";
import { Alert } from "../../components/common/Alert/Alert";
import styles from "./ForgotPasswordPage.module.css";

const LeftContent = () => (
  <div className={styles.leftContent}>
    <p className={styles.eyebrow}>Sécurité</p>
    <h1 className={styles.title}>
      Réinitialisez votre mot de passe.
    </h1>
    <p className={styles.subtitle}>
      Saisissez votre adresse email et nous vous enverrons un lien de
      réinitialisation en quelques secondes.
    </p>
  </div>
);

export const ForgotPasswordPage = () => {
  const { loading, error, success, email, submitForgotPassword, clearError, resetForm } =
    useForgotPassword();

  const [emailInput, setEmailInput] = useState("");
  const [emailError, setEmailError] = useState("");

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmailInput(e.target.value);
    if (emailError) setEmailError("");
    if (error) clearError();
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!emailInput.trim()) {
      setEmailError("L'adresse email est requise");
      return;
    }
    await submitForgotPassword(emailInput.trim());
  };

  const handleResend = async () => {
    if (email) await submitForgotPassword(email);
  };

  const handleNewEmail = () => {
    resetForm();
    setEmailInput("");
    setEmailError("");
  };

  return (
    <AuthLayout left={<LeftContent />}>
      {success ? (
        /* ── État succès ── */
        <>
          <div className={styles.successWrapper}>
            <div className={styles.successIconBox}>
              <MailCheck size={24} />
            </div>
            <h2 className={styles.cardTitle}>Email envoyé !</h2>
            <p className={styles.cardSubtitle}>
              Un lien de réinitialisation a été envoyé à{" "}
              <strong className={styles.successEmail}>{email}</strong>
            </p>
            <p className={styles.successHint}>
              Vérifiez votre boîte email et le dossier spam si nécessaire.
            </p>
          </div>

          <div className={styles.successActions}>
            <Button
              type="button"
              variant="outline"
              size="lg"
              fullWidth
              isLoading={loading}
              onClick={handleResend}
            >
              Renvoyer le lien
            </Button>
            <p className={styles.resendRow}>
              Vous souhaitez utiliser une autre adresse ?{" "}
              <button
                type="button"
                className={styles.textBtn}
                onClick={handleNewEmail}
              >
                Modifier l'adresse
              </button>
            </p>
          </div>

          <div className={styles.footer}>
            <span className={styles.footerText}>Retourner à la connexion ?</span>
            <Link to="/login" className={styles.footerLink}>Se connecter</Link>
          </div>
        </>
      ) : (
        /* ── État formulaire ── */
        <>
          <h2 className={styles.cardTitle}>Mot de passe oublié ?</h2>
          <p className={styles.cardSubtitle}>
            Pas d'inquiétude, ça arrive à tout le monde.
          </p>

          {error && (
            <div className={styles.alertWrapper}>
              <Alert type="error" message={error} onClose={clearError} />
            </div>
          )}

          <form onSubmit={handleSubmit} className={styles.form} noValidate>
            <div className={styles.fieldGroup}>
              <label htmlFor="email" className={styles.label}>
                Adresse email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={emailInput}
                onChange={handleInputChange}
                placeholder="vous@exemple.com"
                autoComplete="email"
                disabled={loading}
                className={`${styles.input} ${emailError ? styles.inputError : ""}`}
                required
              />
              {emailError && <p className={styles.fieldError}>{emailError}</p>}
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              fullWidth
              isLoading={loading}
            >
              {loading ? "Envoi en cours…" : "Envoyer le lien de réinitialisation"}
            </Button>
          </form>

          <div className={styles.footer}>
            <span className={styles.footerText}>Vous vous souvenez ?</span>
            <Link to="/login" className={styles.footerLink}>Se connecter</Link>
          </div>
        </>
      )}
    </AuthLayout>
  );
};

export default ForgotPasswordPage;
