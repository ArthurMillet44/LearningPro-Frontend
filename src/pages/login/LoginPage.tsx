import { useState, useEffect, type ChangeEvent, type FocusEvent } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../hooks/use-auth";
import { validateLoginForm, hasValidationErrors } from "../../utils/validation-utils";
import type { LoginCredentials, ValidationErrors } from "../../types/auth";
import AuthLayout from "../../components/common/AuthLayout/AuthLayout";
import PasswordField from "../../components/common/PasswordField/PasswordField";
import Button from "../../components/common/Button/Button";
import { Alert } from "../../components/common/Alert/Alert";
import styles from "./LoginPage.module.css";

const LeftContent = () => (
  <div className={styles.leftContent}>
    <p className={styles.eyebrow}>Espace membre</p>
    <h1 className={styles.title}>
      Reprenez là où vous vous êtes arrêté.
    </h1>
    <p className={styles.subtitle}>
      Accédez à vos formations, suivez votre progression et prolongez votre apprentissage.
    </p>
  </div>
);

export const LoginPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, loading, error, clearError, isAuthenticated } = useAuth();

  const [credentials, setCredentials] = useState<LoginCredentials>({ email: "", password: "" });
  const [validationErrors, setValidationErrors] = useState<ValidationErrors>({});

  const signupMessage = (location.state as { signupMessage?: string } | null)?.signupMessage ?? null;
  const redirectTo = (location.state as { from?: string } | null)?.from ?? "/";

  useEffect(() => {
    if (isAuthenticated) navigate(redirectTo, { replace: true });
  }, [isAuthenticated, navigate, redirectTo]);

  useEffect(() => {
    const state = location.state as { signupMessage?: string } | null;
    if (state?.signupMessage) navigate("/login", { replace: true, state: null });
  }, [location.state, navigate]);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setCredentials((prev) => ({ ...prev, [name]: value }));
    if (validationErrors[name as keyof ValidationErrors]) {
      setValidationErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (error) clearError();
  };

  const handleBlur = (e: FocusEvent<HTMLInputElement>) => {
    const { name } = e.target;
    const errors = validateLoginForm(credentials);
    if (errors[name as keyof ValidationErrors]) {
      setValidationErrors((prev) => ({ ...prev, [name]: errors[name as keyof ValidationErrors] }));
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const errors = validateLoginForm(credentials);
    setValidationErrors(errors);
    if (hasValidationErrors(errors)) return;

    const result = await login(credentials);
    if (result.success) {
      type State = { from?: { pathname?: string } | string } | null;
      const state = location.state as State;
      let to = "/";
      if (typeof state?.from === "string") to = state.from;
      else if (typeof state?.from === "object" && state?.from?.pathname) to = state.from.pathname;
      navigate(to, { replace: true });
    }
  };

  return (
    <AuthLayout left={<LeftContent />}>
      <h2 className={styles.cardTitle}>Connexion</h2>
      <p className={styles.cardSubtitle}>Heureux de vous revoir.</p>

      {signupMessage && (
        <div className={styles.alertWrapper}>
          <Alert type="success" message={signupMessage} />
        </div>
      )}
      {error && (
        <div className={styles.alertWrapper}>
          <Alert type="error" message={error} onClose={clearError} />
        </div>
      )}

      <form onSubmit={handleSubmit} className={styles.form} noValidate>
        <div className={styles.fieldGroup}>
          <label htmlFor="email" className={styles.label}>Email</label>
          <input
            id="email" name="email" type="email"
            value={credentials.email} onChange={handleChange} onBlur={handleBlur}
            placeholder="vous@exemple.com" autoComplete="email" disabled={loading}
            className={`${styles.input} ${validationErrors.email ? styles.inputError : ""}`}
            required
          />
          {validationErrors.email && <p className={styles.fieldError}>{validationErrors.email}</p>}
        </div>

        <PasswordField
          id="password" name="password" label="Mot de passe"
          value={credentials.password} onChange={handleChange} onBlur={handleBlur}
          error={validationErrors.password} placeholder="Votre mot de passe"
          autoComplete="current-password" disabled={loading}
          labelExtra={
            <Link to="/forgot-password" className={styles.forgotLink}>Oublié ?</Link>
          }
        />

        <Button type="submit" variant="primary" size="lg" fullWidth isLoading={loading}>
          {loading ? "Connexion…" : "Se connecter"}
        </Button>
      </form>

      <div className={styles.footer}>
        <span className={styles.footerText}>Pas encore de compte ?</span>
        <Link to="/signup" className={styles.footerLink}>Créer un compte</Link>
      </div>
    </AuthLayout>
  );
};

export default LoginPage;
