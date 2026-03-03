/**
 * Page de vérification d'email
 * Page de succès affichée après la vérification d'un email
 *
 * TODO: Intégrer la vérification du token lors du développement côté backend
 * - Valider le token avec l'API
 * - Gérer les erreurs (expired, invalid, etc.)
 * - Rediriger vers la page appropriée après succès
 */
import type {FC} from 'react';
import PageHeader from '../../components/common/PageHeader/PageHeader';
import ContentSection from '../../components/common/ContentSection/ContentSection';
import Article from '../../components/common/Article/Article';
import Button from '../../components/common/Button/Button';
import ButtonGroup from '../../components/common/ButtonGroup/ButtonGroup';
import InternalLink from '../../components/common/InternalLink/InternalLink';
import InfoBox from '../../components/common/InfoBox/InfoBox';
import Section from '../../components/common/Section/Section';
import List from '../../components/common/List/List';

/**
 * Composant EmailVerification
 * Affiche la page de succès de vérification d'email en mode démo
 */
const EmailVerification: FC = () => {
    return (
        <div>
            <PageHeader
                title="Email vérifié !"
                subtitle="Votre compte est maintenant actif"
            />
            <ContentSection maxWidth="narrow">
                <Article title="Félicitations" showBorder={false}>
                    <InfoBox variant="success">
                        Votre email a été vérifié avec succès !
                    </InfoBox>
                    <Section title="Que faire maintenant ?">
                        <List
                            items={[
                                {content: 'Vous pouvez maintenant vous connecter à votre compte'},
                                {content: 'Accédez à votre tableau de bord et commencez votre apprentissage'},
                                {content: 'Consultez les formations disponibles'}
                            ]}
                            type="notes-primary"
                            icon="→"
                        />
                    </Section>
                    <ButtonGroup align="center">
                        <InternalLink to="/login">
                            <Button className={styles.loginButton}>
                                Se connecter
                            </Button>
                        </InternalLink>
                    </ButtonGroup>
                    <ButtonGroup align="center">
                        <InternalLink to="/">
                            Retour à l'accueil
                        </InternalLink>
                    </ButtonGroup>
                </Article>
            </ContentSection>
        </div>
    );
};

export default EmailVerification;
