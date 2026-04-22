import { useEffect, useState, type ChangeEvent, type FocusEvent } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { AlertCircle, CheckCircle2, XCircle } from "lucide-react";
import { useResetPassword } from "../../hooks/useResetPassword";
import { validateResetPasswordForm } from "../../utils/validation-utils";
import type { ResetPasswordErrors } from "../../types/reset-password";
import AuthLayout from "../../components/common/AuthLayout/AuthLayout";
import PasswordField from "../../components/common/PasswordField/PasswordField";
import Button from "../../components/common/Button/Button";
import { Alert } from "../../components/common/Alert/Alert";
import styles from "./ResetPasswordPage.module.css";

const LeftContent = () => (
  <div className={styles.leftContent}>
    <p className={styles.eyebrow}>Sécurité</p>
    <h1 className={styles.title}>Choisissez un nouveau mot de passe.</h1>
    <p className={styles.subtitle}>
      Votre nouveau mot de passe doit être sécurisé et différent de l'ancien.
    </p>
  </div>
);

const strengthRules = [
  { label: "Au moins 8 caractères", test: (v: string) => v.length >= 8 },
  { label: "Au moins une lettre",   test: (v: string) => /[A-Za-z]/.test(v) },
  { label: "Au moins un chiffre",   test: (v: string) => /\d/.test(v) },
];

export const ResetPasswordPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { loading, error, success, submitResetPassword, clearError } = useResetPassword();

  const token = searchParams.get("token");

  const [formData, setFormData] = useState({ newPassword: "", confirmPassword: "" });
  const [validationErrors, setValidationErrors] = useState<ResetPasswordErrors>({});

  useEffect(() => {
    if (success) {
      const t = setTimeout(() => navigate("/login"), 2000);
      return () => clearTimeout(t);
    }
  }, [success, navigate]);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (validationErrors[name as keyof ResetPasswordErrors]) {
      setValidationErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (error) clearError();
  };

  const handleBlur = (e: FocusEvent<HTMLInputElement>) => {
    const { name } = e.target;
    const errors = validateResetPasswordForm(formData);
    if (errors[name as keyof ResetPasswordErrors]) {
      setValidationErrors((prev) => ({ ...prev, [name]: errors[name as keyof ResetPasswordErrors] }));
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!token) {
      setValidationErrors({ general: "Token manquant. Veuillez utiliser le lien reçu par email." });
      return;
    }
    const errors = validateResetPasswordForm(formData);
    setValidationErrors(errors as ResetPasswordErrors);
    if (Object.keys(errors).length > 0) return;

    const result = await submitResetPassword(token, formData);
    if (!result.success && result.errors) {
      setValidationErrors(result.errors as ResetPasswordErrors);
    }
  };

  /* ── État token invalide ── */
  if (!token) {
    return (
      <AuthLayout left={<LeftContent />}>
        <div className={styles.invalidWrapper}>
          <div className={styles.invalidIcon}>
            <AlertCircle size={24} />
          </div>
          <h2 className={styles.cardTitle}>Lien invalide</h2>
          <p className={styles.cardSubtitle}>
            Ce lien de réinitialisation est manquant ou invalide. Veuillez en demander un nouveau.
          </p>
        </div>

        <div className={styles.invalidAction}>
          <Button
            type="button"
            variant="primary"
            size="lg"
            fullWidth
            onClick={() => navigate("/forgot-password")}
          >
            Demander un nouveau lien
          </Button>
        </div>

        <div className={styles.footer}>
          <span className={styles.footerText}>Vous vous souvenez ?</span>
          <Link to="/login" className={styles.footerLink}>Se connecter</Link>
        </div>
      </AuthLayout>
    );
  }

  /* ── État formulaire ── */
  return (
    <AuthLayout left={<LeftContent />}>
      <h2 className={styles.cardTitle}>Nouveau mot de passe</h2>
      <p className={styles.cardSubtitle}>
        Choisissez un mot de passe sécurisé pour votre compte.
      </p>

      {success && (
        <div className={styles.alertWrapper}>
          <Alert type="success" message="Mot de passe réinitialisé ! Redirection en cours…" />
        </div>
      )}
      {error && (
        <div className={styles.alertWrapper}>
          <Alert type="error" message={error} onClose={clearError} />
        </div>
      )}
      {validationErrors.general && (
        <div className={styles.alertWrapper}>
          <Alert
            type="error"
            message={validationErrors.general}
            onClose={() => setValidationErrors((p) => ({ ...p, general: undefined }))}
          />
        </div>
      )}

      {!success && (
        <form onSubmit={handleSubmit} className={styles.form} noValidate>
          <PasswordField
            id="newPassword"
            name="newPassword"
            label="Nouveau mot de passe"
            value={formData.newPassword}
            onChange={handleChange}
            onBlur={handleBlur}
            error={validationErrors.newPassword}
            placeholder="Entrez votre nouveau mot de passe"
            autoComplete="new-password"
            disabled={loading}
            required
          />

          <ul className={styles.strengthList}>
            {strengthRules.map((rule) => {
              const ok = rule.test(formData.newPassword);
              return (
                <li key={rule.label} className={`${styles.strengthItem} ${ok ? styles.strengthOk : styles.strengthFail}`}>
                  {ok
                    ? <CheckCircle2 size={14} className={styles.strengthIcon} />
                    : <XCircle size={14} className={styles.strengthIcon} />
                  }
                  {rule.label}
                </li>
              );
            })}
          </ul>

          <PasswordField
            id="confirmPassword"
            name="confirmPassword"
            label="Confirmer le mot de passe"
            value={formData.confirmPassword}
            onChange={handleChange}
            onBlur={handleBlur}
            error={validationErrors.confirmPassword}
            placeholder="Confirmez votre nouveau mot de passe"
            autoComplete="new-password"
            disabled={loading}
            required
          />

          <Button
            type="submit"
            variant="primary"
            size="lg"
            fullWidth
            isLoading={loading}
            disabled={loading || !token}
          >
            {loading ? "Réinitialisation…" : "Réinitialiser mon mot de passe"}
          </Button>
        </form>
      )}

      <div className={styles.footer}>
        <span className={styles.footerText}>Vous vous souvenez ?</span>
        <Link to="/login" className={styles.footerLink}>Se connecter</Link>
      </div>
    </AuthLayout>
  );
};

export default ResetPasswordPage;
