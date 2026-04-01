/**
 * Page de connexion
 * Permet aux utilisateurs de se connecter à leur compte
 */

import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/use-auth';
import FormField from '../../components/common/FormField/FormField';
import Button from '../../components/common/Button/Button';
import { Alert } from '../../components/common/Alert/Alert';
import type { LoginCredentials, ValidationErrors } from '../../types/auth';
import { validateLoginForm, hasValidationErrors } from '../../utils/validation-utils';
import styles from './LoginPage.module.css';

export const LoginPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, loading, error, clearError, isAuthenticated } = useAuth();

  const [credentials, setCredentials] = useState<LoginCredentials>({
    email: '',
    password: '',
  });

  const [validationErrors, setValidationErrors] =
    useState<ValidationErrors>({});

  const [showPassword, setShowPassword] = useState(false);
  const signupMessage =
    (location.state as { signupMessage?: string } | null)?.signupMessage ?? null;

  const redirectTo = (location.state as { from?: string } | null)?.from ?? '/';

  // Redirection si déjà authentifié
  useEffect(() => {
    if (isAuthenticated) {
      navigate(redirectTo, { replace: true });
    }
  }, [isAuthenticated, navigate, redirectTo]);

  useEffect(() => {
    const state = location.state as { signupMessage?: string } | null;
    if (state?.signupMessage) {
      navigate('/login', { replace: true, state: null });
    }
  }, [location.state, navigate]);

  /**
   * Gère les changements de valeur des champs
   */
  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target as HTMLInputElement;

    setCredentials(prev => ({
      ...prev,
      [name]: value,
    }));

    // Efface l'erreur du champ modifié
    if (validationErrors[name as keyof ValidationErrors]) {
      setValidationErrors(prev => ({
        ...prev,
        [name]: undefined,
      }));
    }

    // Efface l'erreur générale
    if (error) {
      clearError();
    }
  };

  /**
   * Gère la validation lors de la perte de focus
   */
  const handleInputBlur = (
    e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name } = e.target as HTMLInputElement;
    const errors = validateLoginForm(credentials);

    if (errors[name as keyof ValidationErrors]) {
      setValidationErrors(prev => ({
        ...prev,
        [name]: errors[name as keyof ValidationErrors],
      }));
    }
  };

  /**
   * Gère la soumission du formulaire
   */
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const errors = validateLoginForm(credentials);
    setValidationErrors(errors);

    if (hasValidationErrors(errors)) {
      return;
    }

    const result = await login(credentials);

    if (result.success) {
      // Si une route précédente a été stockée dans `location.state.from`, y revenir.
      // Sinon rediriger vers la page d'accueil `/`.
      type LoginLocationState = { from?: { pathname?: string } | string } | null;
      const state = location.state as LoginLocationState;

      let redirectTo = "/";
      if (state?.from) {
        if (typeof state.from === "string") {
          redirectTo = state.from;
        } else if (
          typeof state.from === "object" &&
          state.from !== null &&
          "pathname" in state.from &&
          typeof state.from.pathname === "string"
        ) {
          redirectTo = state.from.pathname;
        }
      }

      navigate(redirectTo, { replace: true });
    }
  };

  /**
   * Bascule l'affichage du mot de passe
   */
  const togglePasswordVisibility = () => {
    setShowPassword(prev => !prev);
  };

  return (
    <div className={styles['login-page']}>
      <div className={styles['login-container']}>
        <div className={styles['login-header']}>
          <h1 className={styles['login-title']}>Connexion</h1>
          <p className={styles['login-subtitle']}>
            Accédez à votre espace personnel
          </p>
        </div>

        {signupMessage && <Alert type="success" message={signupMessage} />}

        {error && (
          <Alert
            type="error"
            message={error}
            onClose={clearError}
          />
        )}

        <form onSubmit={handleSubmit} className={styles['login-form']} noValidate>
          <FormField
            name="email"
            type="email"
            label="Adresse email"
            value={credentials.email}
            onChange={handleInputChange}
            onBlur={handleInputBlur}
            error={validationErrors.email}
            placeholder="exemple@email.com"
            required
            autoComplete="email"
            disabled={loading}
          />

          <div className={styles['password-input-wrapper']}>
            <FormField
              name="password"
              type={showPassword ? 'text' : 'password'}
              label="Mot de passe"
              value={credentials.password}
              onChange={handleInputChange}
              onBlur={handleInputBlur}
              error={validationErrors.password}
              placeholder="Entrez votre mot de passe"
              required
              autoComplete="current-password"
              disabled={loading}
            />

            <button
              type="button"
              className={styles['password-toggle']}
              onClick={togglePasswordVisibility}
              aria-label={
                showPassword
                  ? 'Masquer le mot de passe'
                  : 'Afficher le mot de passe'
              }
            >
              {showPassword ? '🙈' : '👁️'}
            </button>
          </div>

          <div className={styles['login-options']}>
            <label className={styles['remember-me']}>
              <input type="checkbox" />
              <span>Se souvenir de moi</span>
            </label>

            <a href="/forgot-password" className={styles['forgot-password-link']}>
              Mot de passe oublié ?
            </a>
          </div>

          <Button
            type="submit"
            variant="primary"
            size="large"
            fullWidth
            disabled={loading}
          >
            {loading ? 'Connexion en cours...' : 'Se connecter'}
          </Button>
        </form>

        <div className={styles['login-footer']}>
          <p className={styles['signup-prompt']}>
            Vous n'avez pas de compte ?{' '}
            <a href="/signup" className={styles['signup-link']}>
              Créer un compte
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
