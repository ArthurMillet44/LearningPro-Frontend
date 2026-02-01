/**
 * Page de contact
 * Permet aux visiteurs et utilisateurs connectés de soumettre une demande
 */
import type {FC} from 'react';
import {useContactForm} from '../../hooks/useContactForm';
import PageHeader from '../../components/common/PageHeader/PageHeader';
import ContentSection from '../../components/common/ContentSection/ContentSection';
import Article from '../../components/common/Article/Article';
import Paragraph from '../../components/common/Paragraph/Paragraph';
import FormField from '../../components/common/FormField/FormField';
import SelectField from '../../components/common/SelectField/SelectField';
import Button from '../../components/common/Button/Button';
import FormRow from '../../components/common/FormRow/FormRow';
import ButtonGroup from '../../components/common/ButtonGroup/ButtonGroup';
import {CheckboxField} from '../../components/common/CheckboxField/CheckboxField';
import {ContactInfoPanel} from '../../components/pages/contact/ContactInfoPanel/ContactInfoPanel';
import {CONTACT_SUBJECTS} from '../../utils/contact-constants';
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
        <div>
            {/* En-tête de la page avec composant réutilisable */}
            <PageHeader
                title="Nous contacter"
                subtitle="Une question sur nos formations ou nos services ? Remplissez le formulaire ci-dessous et nous vous répondrons dans les meilleurs délais."
            />

            {/* Contenu principal avec composant réutilisable */}
            <ContentSection maxWidth="wide">
                <section className={styles.layout}>
                    <Article title="Formulaire de contact" className={styles.formCard}>
                        {isSubmitted ? (
                            <section className={styles.successMessage}>
                                <span className={styles.successIcon} aria-hidden="true">✓</span>
                                <Paragraph className={styles.successTitle}>
                                    <strong>Merci pour votre message !</strong>
                                </Paragraph>
                                <Paragraph className={styles.successText}>
                                    Nous avons bien reçu votre demande. Notre équipe vous répondra dans les
                                    plus brefs délais.
                                </Paragraph>
                            </section>
                        ) : (
                            <form onSubmit={handleSubmit} className={styles.form}>
                                {/* Erreur générale */}
                                {errors.message && (
                                    <Paragraph className={styles.generalError}>{errors.message}</Paragraph>
                                )}

                                {/* Prénom et Nom */}
                                <FormRow>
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
                                </FormRow>

                                {/* Email et Téléphone */}
                                <FormRow>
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
                                </FormRow>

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
                                <FormRow>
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
                                </FormRow>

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
                                <CheckboxField
                                    name="acceptTerms"
                                    checked={formData.acceptTerms}
                                    onChange={handleCheckboxChange}
                                    label={
                                        "J'accepte que mes données soient traitées conformément à la politique de confidentialité de LearningPro"
                                    }
                                    error={errors.acceptTerms}
                                />

                                {/* Boutons */}
                                <ButtonGroup>
                                    <Button type="submit" variant="primary" size="large" isLoading={isLoading}>
                                        Envoyer votre demande
                                    </Button>
                                </ButtonGroup>

                                <Paragraph className={styles.disclaimer}>
                                    Les champs marqués d&apos;un <span className={styles.required}>*</span> sont
                                    obligatoires.
                                </Paragraph>
                            </form>
                        )}
                    </Article>

                    {/* Colonne 2 : Informations de contact */}
                    <ContactInfoPanel className={styles.infoPanel} />
                </section>
            </ContentSection>
        </div>
    );
};

export default ContactPage;
