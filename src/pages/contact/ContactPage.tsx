/**
 * Page de contact
 * Permet aux visiteurs et utilisateurs connectés de soumettre une demande
 */
import type { FC } from 'react';
import { useContactForm } from '../../hooks/useContactForm';
import FormField from '../../components/common/FormField/FormField';
import SelectField from '../../components/common/SelectField/SelectField';
import Button from '../../components/common/Button/Button';
import { CONTACT_SUBJECTS } from '../../utils/contact-constants';
import styles from './ContactPage.module.css';

const ContactPage: FC = () => {
  const {
    formData,
    errors,
    isLoading,
    isSubmitted,
    handleChange,
    handleCheckboxChange,
    handleSubmit,
  } = useContactForm();

  return (
    <div className={styles.contactPage}>
      {/* En-tête de la page */}
      <section className={styles.header}>
        <div className={styles.container}>
          <h1 className={styles.title}>Nous contacter</h1>
          <p className={styles.subtitle}>
            Une question sur nos formations ou nos services ? Remplissez le formulaire ci-dessous
            et nous vous répondrons dans les meilleurs délais.
          </p>
        </div>
      </section>

      {/* Contenu principal */}
      <section className={styles.contentSection}>
        <div className={styles.container}>
          <div className={styles.content}>
            {/* Colonne 1 : Formulaire */}
            <div className={styles.formContainer}>
              {isSubmitted ? (
                <div className={styles.successMessage}>
                  <div className={styles.successIcon}>✓</div>
                  <h2>Merci pour votre message !</h2>
                  <p>
                    Nous avons bien reçu votre demande. Notre équipe vous répondra dans les
                    plus brefs délais.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className={styles.form}>
                  {/* Erreur générale */}
                  {errors.message && (
                    <div className={styles.generalError}>{errors.message}</div>
                  )}

                  {/* Prénom et Nom */}
                  <div className={styles.twoColumns}>
                    <FormField
                      label="Prénom"
                      name="firstName"
                      placeholder="John"
                      value={formData.firstName}
                      onChange={handleChange}
                      error={errors.firstName}
                      required
                    />
                    <FormField
                      label="Nom"
                      name="lastName"
                      placeholder="Doe"
                      value={formData.lastName}
                      onChange={handleChange}
                      error={errors.lastName}
                      required
                    />
                  </div>

                  {/* Email et Téléphone */}
                  <div className={styles.twoColumns}>
                    <FormField
                      label="Email"
                      name="email"
                      type="email"
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      error={errors.email}
                      required
                    />
                    <FormField
                      label="Téléphone (optionnel)"
                      name="phone"
                      type="tel"
                      placeholder="+33 6 12 34 56 78"
                      value={formData.phone ?? ''}
                      onChange={handleChange}
                      error={errors.phone}
                    />
                  </div>

                  {/* Sujet */}
                  <SelectField
                    label="Sujet"
                    name="subject"
                    options={CONTACT_SUBJECTS}
                    placeholder="Sélectionnez un sujet"
                    value={formData.subject}
                    onChange={handleChange}
                    error={errors.subject}
                    required
                  />

                  {/* Entreprise et Fonction */}
                  <div className={styles.twoColumns}>
                    <FormField
                      label="Entreprise"
                      name="company"
                      placeholder="Nom de votre entreprise"
                      value={formData.company ?? ''}
                      onChange={handleChange}
                      error={errors.company}
                    />
                    <FormField
                      label="Fonction"
                      name="jobTitle"
                      placeholder="Votre fonction"
                      value={formData.jobTitle ?? ''}
                      onChange={handleChange}
                      error={errors.jobTitle}
                    />
                  </div>

                  {/* Message */}
                  <FormField
                    label="Message"
                    name="message"
                    placeholder="Décrivez votre demande en détail..."
                    value={formData.message}
                    onChange={handleChange}
                    error={errors.message}
                    required
                    multiline
                    rows={6}
                  />

                  {/* Acceptation des conditions */}
                  <div className={styles.checkboxGroup}>
                    <label className={styles.checkboxLabel}>
                      <input
                        type="checkbox"
                        name="acceptTerms"
                        checked={formData.acceptTerms}
                        onChange={handleCheckboxChange}
                        className={styles.checkbox}
                      />
                      <span>
                        J'accepte que mes données soient traitées conformément à la politique de
                        confidentialité de LearningPro
                      </span>
                    </label>
                    {errors.acceptTerms && (
                      <span className={styles.errorMessage}>{errors.acceptTerms}</span>
                    )}
                  </div>

                  {/* Boutons */}
                  <div className={styles.buttonGroup}>
                    <Button type="submit" variant="primary" size="large" isLoading={isLoading}>
                      Envoyer votre demande
                    </Button>
                  </div>

                  <p className={styles.disclaimer}>
                    Les champs marqués d'un <span style={{ color: '#e74c3c' }}>*</span> sont
                    obligatoires.
                  </p>
                </form>
              )}
            </div>

            {/* Colonne 2 : Informations de contact */}
            <aside className={styles.infoContainer}>
              <div className={styles.infoCard}>
                <h3 className={styles.infoTitle}>Informations de contact</h3>

                <div className={styles.infoItem}>
                  <h4>Adresse</h4>
                  <p>Learning Pro</p>
                  <p>Dreux (28)</p>
                  <p>France</p>
                </div>

                <div className={styles.infoItem}>
                  <h4>Téléphone</h4>
                  <p>
                    <a href="tel:+33XXXXXXXXXX" className={styles.link}>
                      Nous appeler
                    </a>
                  </p>
                </div>

                <div className={styles.infoItem}>
                  <h4>Email</h4>
                  <p>
                    <a href="mailto:contact@learningpro.fr" className={styles.link}>
                      contact@learningpro.fr
                    </a>
                  </p>
                </div>

                <div className={styles.infoItem}>
                  <h4>Horaires</h4>
                  <p>Lundi - Vendredi</p>
                  <p>9h00 - 18h00</p>
                </div>
              </div>

              <div className={styles.infoCard}>
                <h3 className={styles.infoTitle}>Besoin d'aide rapide ?</h3>
                <p>
                  Consultez notre page <strong>FAQ</strong> ou notre <strong>base de connaissance</strong> pour des réponses
                  immédiates.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
