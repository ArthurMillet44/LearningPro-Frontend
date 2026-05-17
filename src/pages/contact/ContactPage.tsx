import type { FC } from "react";
import { Mail, Phone, Send } from "lucide-react";
import { useContactForm } from "../../hooks/useContactForm";
import Button from "../../components/common/Button/Button";
import { CONTACT_SUBJECTS } from "../../utils/contact-constants";
import styles from "./ContactPage.module.css";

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
    <div>
      {/* ── HERO ── */}
      <section className={styles.hero}>
        <div className={styles.heroContainer}>
          <p className={styles.heroEyebrow}>Contact</p>
          <h1 className={styles.heroTitle}>
            Discutons de votre projet pédagogique.
          </h1>
          <p className={styles.heroSubtitle}>
            Décrivez-nous votre contexte, nous revenons vers vous avec une première
            analyse sous 24h ouvrées.
          </p>
        </div>
      </section>

      {/* ── MAIN ── */}
      <section className={styles.main}>
        <div className={styles.mainContainer}>
          <div className={styles.grid}>

            {/* Colonne infos */}
            <div className={styles.infoCol}>
              <h2 className={styles.infoTitle}>Nous joindre</h2>
              <p className={styles.infoSubtitle}>
                Une question rapide ? Contactez-nous directement.
              </p>
              <ul className={styles.infoList}>
                <li className={styles.infoItem}>
                  <div className={styles.infoIconBox}>
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className={styles.infoLabel}>Email</p>
                    <a href="mailto:contact@learningpro.fr" className={styles.infoValue}>
                      contact@learningpro.fr
                    </a>
                  </div>
                </li>
                <li className={styles.infoItem}>
                  <div className={styles.infoIconBox}>
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className={styles.infoLabel}>Téléphone</p>
                    <p className={styles.infoValue}>+33 1 23 45 67 89</p>
                  </div>
                </li>
              </ul>
            </div>

            {/* Formulaire */}
            <div className={styles.formCard}>
              {isSubmitted ? (
                <div className={styles.successCard}>
                  <p className={styles.successTitle}>Message envoyé !</p>
                  <p className={styles.successText}>
                    Nous avons bien reçu votre demande et vous répondrons sous 24h ouvrées.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  {errors.message && (
                    <p className={styles.generalError}>{errors.message}</p>
                  )}

                  <div className={styles.formGrid}>
                    {/* Prénom */}
                    <div className={styles.fieldGroup}>
                      <label htmlFor="firstName" className={styles.label}>
                        Prénom <span className={styles.required}>*</span>
                      </label>
                      <input
                        id="firstName"
                        name="firstName"
                        className={`${styles.input} ${errors.firstName ? styles.inputError : ""}`}
                        placeholder="Jean"
                        value={formData.firstName}
                        onChange={handleChange}
                        maxLength={80}
                        required
                      />
                      {errors.firstName && (
                        <p className={styles.fieldError}>{errors.firstName}</p>
                      )}
                    </div>

                    {/* Nom */}
                    <div className={styles.fieldGroup}>
                      <label htmlFor="lastName" className={styles.label}>
                        Nom <span className={styles.required}>*</span>
                      </label>
                      <input
                        id="lastName"
                        name="lastName"
                        className={`${styles.input} ${errors.lastName ? styles.inputError : ""}`}
                        placeholder="Dupont"
                        value={formData.lastName}
                        onChange={handleChange}
                        maxLength={80}
                        required
                      />
                      {errors.lastName && (
                        <p className={styles.fieldError}>{errors.lastName}</p>
                      )}
                    </div>

                    {/* Email */}
                    <div className={styles.fieldGroup}>
                      <label htmlFor="email" className={styles.label}>
                        Email <span className={styles.required}>*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        className={`${styles.input} ${errors.email ? styles.inputError : ""}`}
                        placeholder="jean@exemple.com"
                        value={formData.email}
                        onChange={handleChange}
                        maxLength={255}
                        required
                      />
                      {errors.email && (
                        <p className={styles.fieldError}>{errors.email}</p>
                      )}
                    </div>

                    {/* Téléphone */}
                    <div className={styles.fieldGroup}>
                      <label htmlFor="phone" className={styles.label}>Téléphone</label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        className={`${styles.input} ${errors.phone ? styles.inputError : ""}`}
                        placeholder="+33 6 12 34 56 78"
                        value={formData.phone ?? ""}
                        onChange={handleChange}
                        maxLength={30}
                      />
                      {errors.phone && (
                        <p className={styles.fieldError}>{errors.phone}</p>
                      )}
                    </div>

                    {/* Sujet */}
                    <div className={`${styles.fieldGroup} ${styles.fullWidth}`}>
                      <label htmlFor="subject" className={styles.label}>
                        Sujet <span className={styles.required}>*</span>
                      </label>
                      <select
                        id="subject"
                        name="subject"
                        className={`${styles.select} ${errors.subject ? styles.inputError : ""}`}
                        value={formData.subject}
                        onChange={handleChange}
                        required
                      >
                        <option value="">Sélectionnez un sujet</option>
                        {CONTACT_SUBJECTS.map((s) => (
                          <option key={s.value} value={s.value}>
                            {s.label}
                          </option>
                        ))}
                      </select>
                      {errors.subject && (
                        <p className={styles.fieldError}>{errors.subject}</p>
                      )}
                    </div>

                    {/* Entreprise */}
                    <div className={styles.fieldGroup}>
                      <label htmlFor="company" className={styles.label}>Entreprise</label>
                      <input
                        id="company"
                        name="company"
                        className={styles.input}
                        placeholder="Nom de votre entreprise"
                        value={formData.company ?? ""}
                        onChange={handleChange}
                        maxLength={120}
                      />
                    </div>

                    {/* Fonction */}
                    <div className={styles.fieldGroup}>
                      <label htmlFor="jobTitle" className={styles.label}>Fonction</label>
                      <input
                        id="jobTitle"
                        name="jobTitle"
                        className={styles.input}
                        placeholder="Votre fonction"
                        value={formData.jobTitle ?? ""}
                        onChange={handleChange}
                        maxLength={120}
                      />
                    </div>

                    {/* Message */}
                    <div className={`${styles.fieldGroup} ${styles.fullWidth}`}>
                      <label htmlFor="message" className={styles.label}>
                        Votre message <span className={styles.required}>*</span>
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        className={`${styles.textarea} ${errors.message ? styles.inputError : ""}`}
                        placeholder="Décrivez votre demande en détail..."
                        value={formData.message}
                        onChange={handleChange}
                        rows={6}
                        maxLength={2000}
                        required
                      />
                      {errors.message && (
                        <p className={styles.fieldError}>{errors.message}</p>
                      )}
                    </div>

                    {/* RGPD */}
                    <div className={`${styles.checkboxRow} ${styles.fullWidth}`}>
                      <input
                        id="acceptTerms"
                        name="acceptTerms"
                        type="checkbox"
                        className={styles.checkboxInput}
                        checked={formData.acceptTerms}
                        onChange={handleCheckboxChange}
                      />
                      <label htmlFor="acceptTerms" className={styles.checkboxLabel}>
                        J'accepte que mes données soient traitées dans le cadre de ma demande,
                        conformément à la politique de confidentialité.{" "}
                        <span className={styles.required}>*</span>
                      </label>
                    </div>
                    {errors.acceptTerms && (
                      <p className={`${styles.fieldError} ${styles.fullWidth}`}>
                        {errors.acceptTerms}
                      </p>
                    )}
                  </div>

                  <div className={styles.submitRow}>
                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      isLoading={isLoading}
                    >
                      <Send size={16} />
                      {isLoading ? "Envoi…" : "Envoyer le message"}
                    </Button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
