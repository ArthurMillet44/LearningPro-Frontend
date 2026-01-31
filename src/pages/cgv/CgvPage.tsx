/**
 * Page des Conditions Générales de Vente (CGV)
 * Accessible à tous les visiteurs et utilisateurs connectés
 * Dernière mise à jour : 14/01/2026
 */
import type {FC} from 'react';
import PageHeader from '../../components/common/PageHeader/PageHeader';
import ContentSection from '../../components/common/ContentSection/ContentSection';
import Article from '../../components/common/Article/Article';
import Subsection from '../../components/common/Subsection/Subsection';
import Paragraph from '../../components/common/Paragraph/Paragraph';
import List from '../../components/common/List/List';
import ExternalLink from '../../components/common/ExternalLink/ExternalLink';

const CgvPage: FC = () => {
    return (
        <div>
            {/* En-tête avec composant réutilisable */}
            <PageHeader
                title="Conditions générales de vente"
            />

            {/* Contenu principal avec composant réutilisable */}
            <ContentSection maxWidth="medium">
                {/* Section 1 : Objet */}
                <Article title="1. Objet" id="objet">
                    <Paragraph>
                        Les présentes Conditions Générales de Vente (CGV) régissent les relations
                        contractuelles entre Learning Pro et toute personne physique ou morale
                        (ci-après « le Client »), dans le cadre de la vente de prestations de formation,
                        d’accompagnement et de ressources pédagogiques.
                    </Paragraph>
                    <Paragraph>
                        Elles s’appliquent aux clients particuliers (B2C) et professionnels (B2B),
                        avec ou sans financement par un tiers (CPF, OPCO, employeur, organisme public).
                    </Paragraph>
                </Article>

                {/* Section 2 : Identification du prestataire */}
                <Article title="2. Identification du prestataire" id="identification">
                    <Paragraph>
                        <strong>Learning Pro</strong>
                        <br />
                        Organisme de formation professionnelle
                        <br />
                        Adresse du siège social : Eure et Loir
                        <br />
                        SIRET : En cours
                        <br />
                        Déclaration d’activité : En cours
                        <br />
                        Email : contact@learning-pro.com
                    </Paragraph>
                </Article>

                {/* Section 3 : Prestations de formation */}
                <Article title="3. Prestations de formation" id="prestations">
                    <Paragraph>Learning Pro propose :</Paragraph>
                    <List items={[
                        'des formations professionnelles (présentiel, distanciel, e-learning),',
                        'des parcours certifiants ou non certifiants,',
                        'des actions de formation financées ou non par des tiers,',
                        'des accompagnements et la création de ressources pédagogiques.'
                    ]} />
                    <Paragraph>
                        Le contenu, les objectifs, la durée, les modalités et les prérequis sont détaillés
                        dans le programme de formation remis au Client avant l’inscription.
                    </Paragraph>
                </Article>

                {/* Section 4 : Modalités d'inscription */}
                <Article title="4. Modalités d'inscription" id="inscription">
                    <Paragraph>L’inscription devient définitive après :</Paragraph>
                    <List items={[
                        "validation du dossier d’inscription,",
                        'acceptation des présentes CGV,',
                        'signature de la convention ou du contrat de formation,',
                        'validation du financement (le cas échéant).'
                    ]} />
                    <Paragraph>
                        Learning Pro se réserve le droit de refuser une inscription en cas de prérequis
                        non remplis ou de dossier incomplet.
                    </Paragraph>
                </Article>

                {/* Section 5 : Tarifs */}
                <Article title="5. Tarifs" id="tarifs">
                    <Paragraph>Les prix sont exprimés :</Paragraph>
                    <List items={[
                        'TTC pour les particuliers',
                        'HT pour les professionnels (TVA selon la réglementation en vigueur)'
                    ]} />
                    <Paragraph>
                        Les tarifs applicables sont ceux en vigueur au moment de l’inscription.
                    </Paragraph>
                </Article>

                {/* Section 6 : Modalités de financement */}
                <Article title="6. Modalités de financement" id="financement">
                    <Subsection title="6.1 Financement personnel">
                        <Paragraph>
                            En cas d’autofinancement, le paiement est exigible selon les modalités précisées
                            lors de l’inscription.
                        </Paragraph>
                    </Subsection>

                    <Subsection title="6.2 Financement par un OPCO / employeur">
                        <Paragraph>L’inscription est conditionnée à :</Paragraph>
                        <List items={[
                            'la validation écrite de la prise en charge par l’OPCO ou l’employeur,',
                            'la réception de l’accord avant le début de la formation.'
                        ]} />
                        <Paragraph>
                            En cas de refus ou d’absence de prise en charge, le Client (ou l’entreprise)
                            reste redevable du coût total de la formation.
                        </Paragraph>
                    </Subsection>

                    <Subsection title="6.3 Financement CPF">
                        <Paragraph>
                            Dans le cadre d’un financement via le Compte Personnel de Formation (CPF) :
                        </Paragraph>
                        <List items={[
                            'l’inscription est réalisée via la plateforme officielle « Mon Compte Formation »,',
                            'la validation du dossier par l’apprenant vaut engagement contractuel.'
                        ]} />
                        <Paragraph>
                            Toute absence non justifiée, abandon ou non-respect des engagements peut entraîner :
                        </Paragraph>
                        <List items={[
                            'l’annulation du financement,',
                            'l’obligation pour l’apprenant de régler personnellement les sommes dues.'
                        ]} />
                    </Subsection>
                </Article>

                {/* Section 7 : Droit de rétractation */}
                <Article title="7. Droit de rétractation (CPF - Particuliers)" id="retractation">
                    <Paragraph>Conformément à la réglementation CPF :</Paragraph>
                    <List items={[
                        'le bénéficiaire dispose d’un délai de rétractation de 14 jours après validation de l’inscription,',
                        'aucun frais ne peut être retenu pendant ce délai.'
                    ]} />
                    <Paragraph>
                        Passé ce délai, toute annulation est soumise aux règles du CPF et aux conditions
                        prévues par la plateforme Mon Compte Formation.
                    </Paragraph>
                </Article>

                {/* Section 8 : Annulation - Report - Abandon */}
                <Article title="8. Annulation - Report - Abandon" id="annulation">
                    <Subsection title="8.1 Annulation par le Client">
                        <List items={[
                            'Annulation avant le début de la formation : selon les conditions du contrat ou du financeur',
                            'Abandon en cours de formation : facturation au prorata des heures réalisées, selon les règles applicables (CPF / OPCO / autofinancement)'
                        ]} />
                    </Subsection>

                    <Subsection title="8.2 Annulation par Learning Pro">
                        <Paragraph>
                            Learning Pro se réserve le droit d’annuler ou reporter une formation notamment en cas :
                        </Paragraph>
                        <List items={[
                            'd’effectif insuffisant,',
                            'de force majeure,',
                            'de circonstances exceptionnelles.'
                        ]} />
                        <Paragraph>
                            Dans ce cas, les sommes versées sont remboursées ou reportées.
                        </Paragraph>
                    </Subsection>
                </Article>

                {/* Section 9 : Obligation des parties */}
                <Article title="9. Obligation des parties" id="obligations">
                    <Subsection title="9.1 Obligations du Client">
                        <Paragraph>Le Client s’engage à :</Paragraph>
                        <List items={[
                            'suivre la formation avec assiduité,',
                            'respecter le règlement intérieur,',
                            'fournir les justificatifs demandés,',
                            'ne pas diffuser les contenus pédagogiques.'
                        ]} />
                        <Paragraph>
                            Tout manquement pourra entraîner une exclusion sans remboursement.
                        </Paragraph>
                    </Subsection>

                    <Subsection title="9.2 Obligations de Learning Pro">
                        <Paragraph>Learning Pro s’engage à :</Paragraph>
                        <List items={[
                            'assurer la formation conformément au programme,',
                            'mettre à disposition les moyens pédagogiques nécessaires,',
                            'assurer le suivi et l’évaluation des acquis,',
                            'délivrer les attestations ou certificats prévus.'
                        ]} />
                    </Subsection>
                </Article>

                {/* Section 10 : Propriété intellectuelle */}
                <Article title="10. Propriété intellectuelle" id="propriete">
                    <Paragraph>
                        Les supports, contenus, méthodes et outils pédagogiques sont protégés par le droit
                        de la propriété intellectuelle.
                    </Paragraph>
                    <Paragraph>
                        Toute reproduction ou diffusion sans autorisation écrite est strictement interdite.
                    </Paragraph>
                </Article>

                {/* Section 11 : Responsabilité */}
                <Article title="11. Responsabilité" id="responsabilite">
                    <Paragraph>
                        Learning Pro est tenu à une obligation de moyens.
                    </Paragraph>
                    <Paragraph>Sa responsabilité ne saurait être engagée en cas :</Paragraph>
                    <List items={[
                        'de mauvaise utilisation des contenus,',
                        'd’interruption technique indépendante de sa volonté,',
                        'de force majeure.'
                    ]} />
                    <Paragraph>
                        La responsabilité est limitée au montant de la formation concernée, dans les limites
                        légales.
                    </Paragraph>
                </Article>

                {/* Section 12 : Réclamations - Médiation */}
                <Article title="12. Réclamations - Médiation" id="reclamations">
                    <Subsection title="12.1 Réclamation">
                        <Paragraph>Toute réclamation doit être adressée à :</Paragraph>
                        <Paragraph>
                            <ExternalLink href="mailto:contact@learning-pro.com" variant="email">
                                contact@learning-pro.com
                            </ExternalLink>
                        </Paragraph>
                    </Subsection>

                    <Subsection title="12.2 Médiation (B2C)">
                        <Paragraph>
                            Conformément au Code de la consommation, le Client particulier peut saisir
                            gratuitement le médiateur de la consommation :
                        </Paragraph>
                        <Paragraph>[Nom du médiateur – coordonnées complètes]</Paragraph>
                    </Subsection>
                </Article>

                {/* Section 13 : Droit applicable - Litiges */}
                <Article title="13. Droit applicable - Litiges" id="litiges">
                    <Paragraph>
                        Les présentes CGV sont soumises au droit français.
                    </Paragraph>
                    <Paragraph>B2C : le consommateur peut saisir la juridiction de son choix</Paragraph>
                    <Paragraph>B2B : litiges soumis aux tribunaux compétents</Paragraph>
                </Article>

                {/* Section 14 : Dispositions finales */}
                <Article title="14. Dispositions finales" id="dispositions" showBorder={false}>
                    <Paragraph>Les présentes CGV prévalent sur tout autre document.</Paragraph>
                    <Paragraph>Learning Pro se réserve le droit de les modifier à tout moment.</Paragraph>
                    <Paragraph>Les CGV applicables sont celles en vigueur à la date de l’inscription.</Paragraph>
                </Article>
            </ContentSection>
        </div>
    );
};

export default CgvPage;

