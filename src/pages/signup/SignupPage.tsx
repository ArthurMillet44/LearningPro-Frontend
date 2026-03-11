/**
 * Page d'inscription
 * Permet aux utilisateurs de créer un compte
 */

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import FormField from '../../components/common/FormField/FormField';
import Button from '../../components/common/Button/Button';
import FormRow from '../../components/common/FormRow/FormRow';
import { CheckboxField } from '../../components/common/CheckboxField/CheckboxField';
import InternalLink from '../../components/common/InternalLink/InternalLink';
import { Alert } from '../../components/common/Alert/Alert';
import type { SignupData, SignupValidationErrors } from '../../types/auth';
import { validateSignupForm, hasValidationErrors } from '../../utils/validation-utils';
import { registerUser } from '../../services/auth-service';
import styles from './SignupPage.module.css';

export const SignupPage = () => {
  const [formData, setFormData] = useState<SignupData>({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    acceptTerms: false,
    newsletterOptIn: false,
  });

  const [validationErrors, setValidationErrors] =
    useState<SignupValidationErrors>({});

  const navigate = useNavigate();
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  /**
   * Gère les changements de valeur des champs texte
   */
  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target as HTMLInputElement;

    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));

    if (validationErrors[name as keyof SignupValidationErrors]) {
      setValidationErrors(prev => ({
        ...prev,
        [name]: undefined,
      }));
    }

    if (submitError) {
      setSubmitError(null);
    }
  };

  /**
   * Gère les changements de valeur des checkboxes
   */
  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;

    setFormData(prev => ({
      ...prev,
      [name]: checked,
    }));

    if (validationErrors[name as keyof SignupValidationErrors]) {
      setValidationErrors(prev => ({
        ...prev,
        [name]: undefined,
      }));
    }

    if (submitError) {
      setSubmitError(null);
    }
  };

  /**
   * Gère la validation lors de la perte de focus
   */
  const handleInputBlur = (
    e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name } = e.target as HTMLInputElement;
    const errors = validateSignupForm(formData);

    if (errors[name as keyof SignupValidationErrors]) {
      setValidationErrors(prev => ({
        ...prev,
        [name]: errors[name as keyof SignupValidationErrors],
      }));
    }
  };

  /**
   * Gère la soumission du formulaire
   */
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const errors = validateSignupForm(formData);
    setValidationErrors(errors);

    if (hasValidationErrors(errors)) {
      return;
    }

    setSubmitError(null);

    const response = await registerUser(formData);

    if (response.success) {
      const message =
        response.message ||
        'Votre compte a bien été créé. Vous pouvez maintenant vous connecter.';
      navigate('/login', { state: { signupMessage: message } });
      return;
    } else {
      setSubmitError(response.message || "Erreur lors de l'inscription");
    }
  };

  return (
    <div className={styles['signup-page']}>
      <div className={styles['signup-container']}>
        <div className={styles['signup-header']}>
          <h1 className={styles['signup-title']}>Créer un compte</h1>
          <p className={styles['signup-subtitle']}>
            Rejoignez LearningPro en quelques secondes
          </p>
        </div>

        {submitError && <Alert type="error" message={submitError} />}

        <form
          onSubmit={handleSubmit}
          className={styles['signup-form']}
          noValidate
        >
          <FormRow columns={2}>
            <FormField
              name="firstName"
              label="Prénom"
              value={formData.firstName}
              onChange={handleInputChange}
              onBlur={handleInputBlur}
              error={validationErrors.firstName}
              placeholder="Jean"
              required
              autoComplete="given-name"
            />
            <FormField
              name="lastName"
              label="Nom"
              value={formData.lastName}
              onChange={handleInputChange}
              onBlur={handleInputBlur}
              error={validationErrors.lastName}
              placeholder="Dupont"
              required
              autoComplete="family-name"
            />
          </FormRow>

          <FormField
            name="email"
            type="email"
            label="Adresse email"
            value={formData.email}
            onChange={handleInputChange}
            onBlur={handleInputBlur}
            error={validationErrors.email}
            placeholder="exemple@email.com"
            required
            autoComplete="email"
          />

          <div className={styles['password-input-wrapper']}>
            <FormField
              name="password"
              type={showPassword ? 'text' : 'password'}
              label="Mot de passe"
              value={formData.password}
              onChange={handleInputChange}
              onBlur={handleInputBlur}
              error={validationErrors.password}
              placeholder="Créez un mot de passe sécurisé"
              required
              autoComplete="new-password"
            />

            <button
              type="button"
              className={styles['password-toggle']}
              onClick={() => setShowPassword(prev => !prev)}
              aria-label={
                showPassword
                  ? 'Masquer le mot de passe'
                  : 'Afficher le mot de passe'
              }
            >
              {showPassword ? '🙈' : '👁️'}
            </button>
          </div>

          <div className={styles['password-input-wrapper']}>
            <FormField
              name="confirmPassword"
              type={showConfirmPassword ? 'text' : 'password'}
              label="Confirmer le mot de passe"
              value={formData.confirmPassword}
              onChange={handleInputChange}
              onBlur={handleInputBlur}
              error={validationErrors.confirmPassword}
              placeholder="Confirmez votre mot de passe"
              required
              autoComplete="new-password"
            />

            <button
              type="button"
              className={styles['password-toggle']}
              onClick={() => setShowConfirmPassword(prev => !prev)}
              aria-label={
                showConfirmPassword
                  ? 'Masquer la confirmation du mot de passe'
                  : 'Afficher la confirmation du mot de passe'
              }
            >
              {showConfirmPassword ? '🙈' : '👁️'}
            </button>
          </div>

          <p className={styles['password-hint']}>
            Minimum 8 caractères, avec lettres et chiffres.
          </p>

          <CheckboxField
            name="acceptTerms"
            checked={formData.acceptTerms}
            onChange={handleCheckboxChange}
            error={validationErrors.acceptTerms}
            label={
              <>
                J'accepte les{' '}
                <InternalLink to="/cgu" className={styles['inline-link']}>
                  Conditions Générales d'Utilisation
                </InternalLink>{' '}
                et la{' '}
                <InternalLink
                  to="/politique-confidentialite"
                  className={styles['inline-link']}
                >
                  Politique de confidentialité
                </InternalLink>
              </>
            }
          />

          <CheckboxField
            name="newsletterOptIn"
            checked={formData.newsletterOptIn}
            onChange={handleCheckboxChange}
            label="Recevoir les actualités et conseils LearningPro"
          />

          <Button type="submit" variant="primary" size="large" fullWidth>
            Créer mon compte
          </Button>
        </form>

        <div className={styles['signup-footer']}>
          <p className={styles['login-prompt']}>
            Déjà un compte ?{' '}
            <InternalLink to="/login" className={styles['login-link']}>
              Se connecter
            </InternalLink>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
