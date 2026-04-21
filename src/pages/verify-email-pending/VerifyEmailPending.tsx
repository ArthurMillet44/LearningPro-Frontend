/**
 * Page d'attente de vérification d'email
 * Affichée après l'inscription jusqu'à ce que l'email soit validé
 */
import type {FC} from 'react';
import {Fragment, useEffect, useState} from 'react';
import PageHeader from '../../components/common/PageHeader/PageHeader';
import ContentSection from '../../components/common/ContentSection/ContentSection';
import Article from '../../components/common/Article/Article';
import Paragraph from '../../components/common/Paragraph/Paragraph';
import Button from '../../components/common/Button/Button';
import ExternalLink from '../../components/common/ExternalLink/ExternalLink';
import List from '../../components/common/List/List';
import InfoBox from '../../components/common/InfoBox/InfoBox';
import Section from '../../components/common/Section/Section';
import styles from './VerifyEmailPending.module.css';

const ERROR_MESSAGE = 'Une erreur est survenue. Veuillez réessayer.';
const SUCCESS_RESET_TIME = 5000; // 5 secondes

interface VerifyEmailPendingProps {
    email?: string;
    onResendEmail?: () => Promise<void>;
}

/**
 * Masque partiellement l'email pour l'affichage
 * @param email - Email complet
 * @returns Email masqué (ex : a***l@domain.com)
 */
const maskEmail = (email: string): string => {
    const parts = email.split('@');
    if (parts.length !== 2) return email; // Retourner l'email inchangé si format invalide

    const [localPart, domain] = parts;
    const masked = localPart.length > 2
        ? localPart[0] + '*'.repeat(localPart.length - 2) + localPart[localPart.length - 1]
        : localPart;
    return `${masked}@${domain}`;
};

/**
 * Composant VerifyEmailPending
 * Affiche une page d'attente pour la vérification d'email avec possibilité de renvoi
 */
const VerifyEmailPending: FC<VerifyEmailPendingProps> = ({
                                                             email = 'votre@email.com',
                                                             onResendEmail
                                                         }) => {
    const [isLoading, setIsLoading] = useState(false);
    const [isSent, setIsSent] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // Réinitialiser le message de succès après quelques secondes
    useEffect(() => {
        if (!isSent) return;
        const timer = setTimeout(() => setIsSent(false), SUCCESS_RESET_TIME);
        return () => clearTimeout(timer);
    }, [isSent]);

    /**
     * Gère le renvoi de l'email de vérification
     */
    const handleResendEmail = async () => {
        if (!onResendEmail) return;

        try {
            setIsLoading(true);
            setError(null);
            await onResendEmail();
            setIsSent(true);
        } catch (err) {
            const message = err instanceof Error ? err.message : ERROR_MESSAGE;
            setError(message);
        } finally {
            setIsLoading(false);
        }
    };

    const maskedEmail = maskEmail(email);

    return (
        <Fragment>
            <PageHeader
                title="Vérifiez votre email"
                subtitle="Dernière étape pour sécuriser votre compte"
            />

            <ContentSection maxWidth="narrow">
                <Article title="Email de vérification envoyé" showBorder={false}>
                    <InfoBox variant="info">
                        <Paragraph className={styles.mainMessage}>
                            Un email de vérification a été envoyé à :
                        </Paragraph>
                        <p className={styles.emailDisplay}>{maskedEmail}</p>
                    </InfoBox>

                    <Section title="Que faire maintenant ?">
                        <Paragraph>
                            Suivez ces étapes pour vérifier votre email :
                        </Paragraph>
                        <List
                            items={[
                                {content: 'Consultez votre boîte email (ou dossier spam)'},
                                {content: 'Cliquez sur le lien de vérification'},
                                {content: 'Votre compte sera automatiquement activé'}
                            ]}
                            type="notes-primary"
                            icon="→"
                        />
                    </Section>

                    {error && <InfoBox variant="error">{error}</InfoBox>}

                    {isSent && (
                        <InfoBox variant="success">
                            Email renvoyé avec succès !
                        </InfoBox>
                    )}

                    <section className={styles.resendSection}>
                        <Paragraph className={styles.resendLabel}>
                            Vous n'avez pas reçu l'email ?
                        </Paragraph>
                        <Button
                            variant="secondary"
                            onClick={handleResendEmail}
                            disabled={isLoading || isSent}
                            className={styles.resendButton}
                            aria-label="Renvoyer l'email de vérification"
                        >
                            {isLoading ? 'Envoi en cours...' : 'Renvoyer l\'email'}
                        </Button>
                    </section>

                    <Section title="Remarques importantes" variant="secondary">
                        <List
                            items={[
                                {content: 'Le lien expire après 24 heures'},
                                {content: 'Vérifiez votre dossier spam ou courrier indésirable'},
                                {content: 'Vous ne pouvez pas vous connecter avant vérification'}
                            ]}
                            type="notes-secondary"
                            icon="•"
                        />
                    </Section>

                    <Section variant="neutral">
                        <Paragraph>
                            Des problèmes ? Contactez-nous à{' '}
                            <ExternalLink
                                href="mailto:support@learning-pro.com"
                                variant="email"
                            >
                                support@learning-pro.com
                            </ExternalLink>
                        </Paragraph>
                    </Section>
                </Article>
            </ContentSection>
        </Fragment>
    );
};

export default VerifyEmailPending;
