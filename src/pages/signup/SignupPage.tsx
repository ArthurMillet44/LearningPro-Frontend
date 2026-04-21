import { useState, type ChangeEvent, type FocusEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Check } from "lucide-react";
import { validateSignupForm, hasValidationErrors } from "../../utils/validation-utils";
import type { SignupData, SignupValidationErrors } from "../../types/auth";
import { registerUser } from "../../services/auth-service";
import AuthLayout from "../../components/common/AuthLayout/AuthLayout";
import PasswordField from "../../components/common/PasswordField/PasswordField";
import Button from "../../components/common/Button/Button";
import { Alert } from "../../components/common/Alert/Alert";
import styles from "./SignupPage.module.css";

const benefits = [
  "Accès à votre espace personnel",
  "Suivi de progression sur vos formations",
  "Téléchargement des ressources achetées",
  "Offres réservées aux membres",
];

const LeftContent = () => (
  <div className={styles.leftContent}>
    <p className={styles.eyebrow}>Inscription</p>
    <h1 className={styles.title}>
      Rejoignez LearningPro et boostez vos compétences pédagogiques.
    </h1>
    <ul className={styles.benefitsList}>
      {benefits.map((b) => (
        <li key={b} className={styles.benefit}>
          <span className={styles.benefitIcon}><Check size={14} /></span>
          {b}
        </li>
      ))}
    </ul>
  </div>
);

const initialForm: SignupData = {
  firstName: "", lastName: "", email: "",
  password: "", confirmPassword: "",
  acceptTerms: false, newsletterOptIn: false,
};

export const SignupPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<SignupData>(initialForm);
  const [validationErrors, setValidationErrors] = useState<SignupValidationErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (validationErrors[name as keyof SignupValidationErrors]) {
      setValidationErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (submitError) setSubmitError(null);
  };

  const handleCheckbox = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setFormData((prev) => ({ ...prev, [name]: checked }));
    if (validationErrors[name as keyof SignupValidationErrors]) {
      setValidationErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleBlur = (e: FocusEvent<HTMLInputElement>) => {
    const { name } = e.target;
    const errors = validateSignupForm(formData);
    if (errors[name as keyof SignupValidationErrors]) {
      setValidationErrors((prev) => ({ ...prev, [name]: errors[name as keyof SignupValidationErrors] }));
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const errors = validateSignupForm(formData);
    setValidationErrors(errors);
    if (hasValidationErrors(errors)) return;

    setIsLoading(true);
    setSubmitError(null);
    const response = await registerUser(formData);
    setIsLoading(false);

    if (response.success) {
      navigate("/login", {
        state: {
          signupMessage: response.message || "Votre compte a bien été créé. Vous pouvez maintenant vous connecter.",
        },
      });
    } else {
      setSubmitError(response.message || "Erreur lors de l'inscription");
    }
  };

  return (
    <AuthLayout left={<LeftContent />}>
      <h2 className={styles.cardTitle}>Créer mon compte</h2>
      <p className={styles.cardSubtitle}>C'est gratuit, sans engagement.</p>

      {submitError && (
        <div className={styles.alertWrapper}>
          <Alert type="error" message={submitError} />
        </div>
      )}

      <form onSubmit={handleSubmit} className={styles.form} noValidate>
        <div className={styles.nameGrid}>
          <div className={styles.fieldGroup}>
            <label htmlFor="firstName" className={styles.label}>Prénom</label>
            <input
              id="firstName" name="firstName" value={formData.firstName}
              onChange={handleChange} onBlur={handleBlur}
              placeholder="Jean" autoComplete="given-name" maxLength={80}
              className={`${styles.input} ${validationErrors.firstName ? styles.inputError : ""}`}
              required
            />
            {validationErrors.firstName && <p className={styles.fieldError}>{validationErrors.firstName}</p>}
          </div>
          <div className={styles.fieldGroup}>
            <label htmlFor="lastName" className={styles.label}>Nom</label>
            <input
              id="lastName" name="lastName" value={formData.lastName}
              onChange={handleChange} onBlur={handleBlur}
              placeholder="Dupont" autoComplete="family-name" maxLength={80}
              className={`${styles.input} ${validationErrors.lastName ? styles.inputError : ""}`}
              required
            />
            {validationErrors.lastName && <p className={styles.fieldError}>{validationErrors.lastName}</p>}
          </div>
        </div>

        <div className={styles.fieldGroup}>
          <label htmlFor="email" className={styles.label}>Email professionnel</label>
          <input
            id="email" name="email" type="email" value={formData.email}
            onChange={handleChange} onBlur={handleBlur}
            placeholder="vous@exemple.com" autoComplete="email" maxLength={255}
            className={`${styles.input} ${validationErrors.email ? styles.inputError : ""}`}
            required
          />
          {validationErrors.email && <p className={styles.fieldError}>{validationErrors.email}</p>}
        </div>

        <PasswordField
          id="password" name="password" label="Mot de passe"
          value={formData.password} onChange={handleChange} onBlur={handleBlur}
          error={validationErrors.password} placeholder="Créez un mot de passe sécurisé"
          autoComplete="new-password"
        />
        <p className={styles.passwordHint}>Minimum 8 caractères, avec lettres et chiffres.</p>

        <PasswordField
          id="confirmPassword" name="confirmPassword" label="Confirmer le mot de passe"
          value={formData.confirmPassword} onChange={handleChange} onBlur={handleBlur}
          error={validationErrors.confirmPassword} placeholder="Confirmez votre mot de passe"
          autoComplete="new-password"
        />

        <div className={styles.checkboxRow}>
          <input
            id="acceptTerms" name="acceptTerms" type="checkbox"
            checked={formData.acceptTerms} onChange={handleCheckbox}
            className={styles.checkboxInput}
          />
          <label htmlFor="acceptTerms" className={styles.checkboxLabel}>
            J'accepte les{" "}
            <Link to="/cgu" className={styles.inlineLink}>Conditions Générales d'Utilisation</Link>
            {" "}et la{" "}
            <Link to="/politique-confidentialite" className={styles.inlineLink}>Politique de confidentialité</Link>
          </label>
        </div>
        {validationErrors.acceptTerms && <p className={styles.fieldError}>{validationErrors.acceptTerms}</p>}

        <div className={styles.checkboxRow}>
          <input
            id="newsletterOptIn" name="newsletterOptIn" type="checkbox"
            checked={formData.newsletterOptIn} onChange={handleCheckbox}
            className={styles.checkboxInput}
          />
          <label htmlFor="newsletterOptIn" className={styles.checkboxLabel}>
            Recevoir les actualités et conseils LearningPro
          </label>
        </div>

        <Button type="submit" variant="primary" size="lg" fullWidth isLoading={isLoading}>
          {isLoading ? "Création…" : "Créer mon compte"}
        </Button>
      </form>

      <div className={styles.footer}>
        <span className={styles.footerText}>Déjà un compte ?</span>
        <Link to="/login" className={styles.footerLink}>Se connecter</Link>
      </div>
    </AuthLayout>
  );
};

export default SignupPage;
