/**
 * Page des Conditions Générales d’Utilisation (CGU)
 * Accessible à tous les visiteurs et utilisateurs connectés
 * Dernière mise à jour : 14/01/2026
 */
import type {FC} from 'react';
import {InternalLink} from '../../components/common/InternalLink/InternalLink';
import PageHeader from '../../components/common/PageHeader/PageHeader';
import ContentSection from '../../components/common/ContentSection/ContentSection';
import Article from '../../components/common/Article/Article';
import Subsection from '../../components/common/Subsection/Subsection';
import Paragraph from '../../components/common/Paragraph/Paragraph';
import List from '../../components/common/List/List';
import ExternalLink from '../../components/common/ExternalLink/ExternalLink';
import styles from './CguPage.module.css';

export const CguPage: FC = () => {
    return (
        <div className={styles.page}>
            {/* En-tête avec composant réutilisable */}
            <PageHeader
                title="Conditions générales d'utilisation"
                subtitle="Dernière mise à jour le 14/01/2026"
            />

            {/* Contenu principal avec composant réutilisable */}
            <ContentSection maxWidth="medium">
                {/* Section 1 : Définitions */}
                <Article title="1. Définitions" id="definitions">
                    <Paragraph>
                        <strong>Site :</strong> désigne le site internet animé par l’Editeur, accessible à l’adresse{' '}
                        <ExternalLink href="https://www.learning-pro.com">
                            www.learning-pro.com
                        </ExternalLink>{' '}
                        et permettant aux utilisateurs et annonceurs d’accéder aux Services.
                    </Paragraph>
                    <Paragraph>
                        <strong>Services :</strong> désigne les services mis à disposition des utilisateurs via le Site,
                        à savoir :
                    </Paragraph>
                    <List items={[
                        'Formations professionnelles',
                        "Services d'accompagnement et de conseil",
                        'Création de ressources pédagogiques'
                    ]} />
                    <Paragraph>
                        <strong>Utilisateur :</strong> désigne tout visiteur et utilisateur connecté, ayant accès aux
                        Services via le Site.
                    </Paragraph>
                    <Paragraph>
                        <strong>Éditeur :</strong> désigne l’entreprise Learning Pro, telle qu’identifiée dans les{' '}
                        <InternalLink to="/mentions-legales">
                            mentions légales du site
                        </InternalLink>.
                    </Paragraph>
                </Article>

                {/* Section 2 : Acceptation des CGU */}
                <Article title="2. Acceptation des CGU" id="acceptation">
                    <Paragraph>
                        L'utilisation du Site et de ses sous-domaines implique l'acceptation pleine et entière des
                        présentes CGU. Learning Pro se réserve le droit de les modifier à tout moment.
                    </Paragraph>
                    <Paragraph>Le site permet de :</Paragraph>
                    <List items={[
                        'Présenter nos formations et services',
                        "S'inscrire en ligne aux formations",
                        'Accéder à la plateforme LMS Moodle (apprenants inscrits)',
                        'Acheter des ressources pédagogiques',
                        'Consulter le blog et les actualités'
                    ]} />
                </Article>

                {/* Section 3 : Compte utilisateur */}
                <Article title="3. Compte utilisateur" id="compte-utilisateur">
                    <Subsection title="3.1 Création de compte">
                        <Paragraph>
                            L'accès à certains services nécessite la création d'un compte avec des informations exactes
                            et complètes.
                        </Paragraph>
                    </Subsection>
                    <Subsection title="3.2 Identifiants">
                        <Paragraph>
                            Vous êtes responsable de la confidentialité de votre mot de passe. Toute utilisation de votre
                            compte est présumée faite par vous.
                        </Paragraph>
                    </Subsection>
                    <Subsection title="3.3 Suppression">
                        <Paragraph>
                            Nous pouvons suspendre votre compte en cas de non-respect des CGU, d'informations fausses ou
                            de non-paiement. Vous pouvez demander la suppression de votre compte à tout moment.
                        </Paragraph>
                    </Subsection>
                </Article>

                {/* Section 4 : Services proposés */}
                <Article title="4. Services proposés" id="services-proposes">
                    <List items={[
                        'Formations professionnelles',
                        "Services d'accompagnement et de conseil",
                        'Création de ressources pédagogiques'
                    ]} />
                    <Paragraph>
                        Les conditions commerciales (prix, paiement, annulation) sont régies par nos{' '}
                        <InternalLink to="/cgv">
                            Conditions Générales de Vente (CGV)
                        </InternalLink>.
                    </Paragraph>
                </Article>

                {/* Section 5 : Plateforme LMS Moodle */}
                <Article title="5. Plateforme LMS Moodle" id="moodle">
                    <Paragraph>Les apprenants inscrits reçoivent leurs accès par email. Vous vous engagez à :</Paragraph>
                    <List items={[
                        'Ne pas partager vos identifiants',
                        'Ne pas télécharger ou diffuser les contenus sans autorisation',
                        'Respecter les autres utilisateurs'
                    ]} />
                    <Paragraph>
                        L'accès reste actif pendant la formation et la période définie dans les CGV.
                    </Paragraph>
                </Article>

                {/* Section 6 : Propriété intellectuelle */}
                <Article title="6. Propriété intellectuelle" id="propriete-intellectuelle">
                    <Paragraph>
                        Tous les contenus du Site et de la plateforme LMS (textes, images, vidéos, cours, logos) sont
                        protégés par le droit d'auteur.
                    </Paragraph>
                    <Paragraph>
                        Toute utilisation, reproduction, diffusion, commercialisation, modification de toute ou partie
                        du Site, sans autorisation expresse de l’Editeur est prohibée et pourra entraîner des actions
                        et poursuites judiciaires telles que prévues par la règlementation et la loi françaises en
                        vigueur.
                    </Paragraph>
                </Article>

                {/* Section 7 : Données personnelles */}
                <Article title="7. Données personnelles" id="donnees-personnelles">
                    <Paragraph>
                        Dans le cadre de l’utilisation du Site et/ou des Services, l’Éditeur est amené à collecter et
                        traiter des données à caractère personnel concernant l’Utilisateur.
                    </Paragraph>
                    <Paragraph>
                        Ces traitements sont effectués conformément à la réglementation applicable en matière de
                        protection des données personnelles, et notamment au Règlement (UE) 2016/679 du 27 avril 2016
                        (dit « RGPD ») et à la loi n°78-17 du 6 janvier 1978 modifiée.
                    </Paragraph>
                    <Paragraph>
                        Les modalités de collecte, de traitement, de conservation et de protection des données
                        personnelles, ainsi que les droits dont disposent les Utilisateurs à ce titre, sont détaillées
                        dans la{' '}
                        <InternalLink to="/politique-confidentialite">
                            Politique de confidentialité
                        </InternalLink>.
                    </Paragraph>
                    <Paragraph>L’Utilisateur est invité à la consulter attentivement.</Paragraph>
                </Article>

                {/* Section 8 : Cookies */}
                <Article title="8. Cookies" id="cookies">
                    <Paragraph>
                        Lors de la navigation sur le Site, des cookies et autres traceurs peuvent être déposés sur le
                        terminal de l’Utilisateur.
                    </Paragraph>
                    <Paragraph>
                        Ces cookies permettent notamment d’assurer le bon fonctionnement du Site, d’en mesurer
                        l’audience et, le cas échéant, d’améliorer l’expérience utilisateur.
                    </Paragraph>
                    <Paragraph>
                        Les modalités d’utilisation des cookies (finalités, durée de conservation, paramètres de
                        gestion du consentement) sont détaillées dans la{' '}
                        <InternalLink to="/politique-cookies">
                            Politique de cookies
                        </InternalLink>.
                    </Paragraph>
                    <Paragraph>
                        L’Utilisateur est invité à la consulter afin d’en savoir plus sur la gestion des cookies.
                    </Paragraph>
                </Article>

                {/* Section 9 : Vos obligations */}
                <Article title="9. Vos obligations" id="obligations">
                    <Subsection title="9.1 Vos engagements">
                        <Paragraph>Vous vous engagez à :</Paragraph>
                        <List items={[
                            'Utiliser le Site de manière loyale',
                            'Fournir des informations exactes',
                            'Ne pas perturber le fonctionnement du Site',
                            'Respecter la propriété intellectuelle'
                        ]} />
                    </Subsection>
                    <Subsection title="9.2 Interdictions">
                        <Paragraph>Vous ne pouvez pas :</Paragraph>
                        <List items={[
                            'Faire un usage illégal ou frauduleux du Site',
                            'Diffuser des contenus illicites',
                            'Reproduire des contenus sans autorisation',
                            'Partager vos identifiants'
                        ]} />
                    </Subsection>
                </Article>

                {/* Section 10 : Limitation de responsabilité */}
                <Article title="10. Limitation de responsabilité" id="responsabilite">
                    <Paragraph>
                        L’Editeur met tout en œuvre pour assurer l’exactitude et la mise à jour des informations
                        diffusées sur le Site. Toutefois, l’Editeur ne peut garantir l’absence d’erreurs, d’omissions
                        ou d’indisponibilités temporaires du Site.
                    </Paragraph>
                    <Paragraph>
                        L’accès au site peut être interrompu à tout moment pour des raisons de maintenance, de sécurité
                        ou en cas de force majeure.
                    </Paragraph>
                    <Paragraph>
                        L’Editeur ne saurait être tenu responsable des dommages directs ou indirects résultant de
                        l’utilisation du Site, dans la limite des dispositions légales applicables.
                    </Paragraph>
                    <Paragraph>La responsabilité de l’Editeur ne pourra en aucun cas être engagée en cas de :</Paragraph>
                    <List items={[
                        'dysfonctionnements techniques indépendants de sa volonté,',
                        'contamination par des virus ou logiciels malveillants,',
                        'utilisation du Site non conforme aux présentes CGU,',
                        'contenus des sites tiers accessibles via des liens hypertextes.'
                    ]} />
                </Article>

                {/* Section 11 : Litiges */}
                <Article title="11. Litiges" id="litiges">
                    <Paragraph>Pour toute réclamation :</Paragraph>
                    <Paragraph>
                        <ExternalLink href="mailto:contact@learning-pro.com" variant="email">
                            contact@learning-pro.com
                        </ExternalLink>
                    </Paragraph>
                    <Paragraph>
                        En cas de litige non résolu à l'amiable, vous pouvez saisir gratuitement un médiateur de la
                        consommation : [Coordonnées du médiateur - à compléter]
                    </Paragraph>
                    <Paragraph>Le droit applicable est le droit français.</Paragraph>
                </Article>

                {/* Section 12 : Dispositions finales */}
                <Article title="12. Dispositions finales" id="dispositions-finales" showBorder={false}>
                    <Paragraph>Ces CGU constituent l'intégralité de l'accord concernant l'utilisation du Site</Paragraph>
                    <Paragraph>Si une clause est invalide, les autres restent applicables</Paragraph>
                    <Paragraph>
                        L’Editeur peut modifier ces CGU à tout moment (version en vigueur : celle du jour de
                        connexion)
                    </Paragraph>
                </Article>
            </ContentSection>
        </div>
    );
};
