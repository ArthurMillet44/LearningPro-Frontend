import type { FC } from "react";
import LegalLayout from "../../components/common/LegalLayout/LegalLayout";
import Paragraph from "../../components/common/Paragraph/Paragraph";
import List from "../../components/common/List/List";
import ExternalLink from "../../components/common/ExternalLink/ExternalLink";

const CgvPage: FC = () => {
  return (
    <LegalLayout
      eyebrow="Légal"
      title="Conditions générales de vente"
      lastUpdated="14/01/2026"
    >
      <div>
        {/* Section 1 : Objet */}
        <section id="objet">
          <h3>1. Objet</h3>
            <Paragraph>
              Les présentes Conditions Générales de Vente (CGV) régissent les
              relations contractuelles entre Learning Pro et toute personne
              physique ou morale (ci-après « le Client »), dans le cadre de la
              vente de prestations de formation, d’accompagnement et de
              ressources pédagogiques.
            </Paragraph>
            <Paragraph>
              Elles s’appliquent aux clients particuliers (B2C) et
              professionnels (B2B), avec ou sans financement par un tiers (CPF,
              OPCO, employeur, organisme public).
            </Paragraph>
        </section>

        {/* Section 2 : Identification du prestataire */}
        <section id="identification">
          <h3>2. Identification du prestataire</h3>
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
        </section>

        {/* Section 3 : Prestations de formation */}
        <section id="prestations">
          <h3>3. Prestations de formation</h3>
            <Paragraph>Learning Pro propose :</Paragraph>
            <List
              items={[
                "des formations professionnelles (présentiel, distanciel, e-learning),",
                "des parcours certifiants ou non certifiants,",
                "des actions de formation financées ou non par des tiers,",
                "des accompagnements et la création de ressources pédagogiques.",
              ]}
            />
            <Paragraph>
              Le contenu, les objectifs, la durée, les modalités et les
              prérequis sont détaillés dans le programme de formation remis au
              Client avant l’inscription.
            </Paragraph>
          </section>

        {/* Section 4 : Modalités d'inscription */}
        <section id="inscription">
          <h3>4. Modalités d'inscription</h3>
            <Paragraph>L’inscription devient définitive après :</Paragraph>
            <List
              items={[
                "validation du dossier d’inscription,",
                "acceptation des présentes CGV,",
                "signature de la convention ou du contrat de formation,",
                "validation du financement (le cas échéant).",
              ]}
            />
            <Paragraph>
              Learning Pro se réserve le droit de refuser une inscription en cas
              de prérequis non remplis ou de dossier incomplet.
            </Paragraph>
        </section>

        {/* Section 5 : Tarifs */}
        <section id="tarifs">
          <h3>5. Tarifs</h3>
            <Paragraph>Les prix sont exprimés :</Paragraph>
            <List
              items={[
                "TTC pour les particuliers",
                "HT pour les professionnels (TVA selon la réglementation en vigueur)",
              ]}
            />
            <Paragraph>
              Les tarifs applicables sont ceux en vigueur au moment de
              l’inscription.
            </Paragraph>
        </section>

        {/* Section 6 : Modalités de financement */}
        <section id="financement">
          <h3>6. Modalités de financement</h3>
            <h2>6.1 Financement personnel</h2>
              <Paragraph>
                En cas d’autofinancement, le paiement est exigible selon les
                modalités précisées lors de l’inscription.
              </Paragraph>

            <h2>6.2 Financement par un OPCO / employeur</h2>
              <Paragraph>L’inscription est conditionnée à :</Paragraph>
              <List
                items={[
                  "la validation écrite de la prise en charge par l’OPCO ou l’employeur,",
                  "la réception de l’accord avant le début de la formation.",
                ]}
              />
              <Paragraph>
                En cas de refus ou d’absence de prise en charge, le Client (ou
                l’entreprise) reste redevable du coût total de la formation.
              </Paragraph>

            <h2>6.3 Financement CPF</h2>
              <Paragraph>
                Dans le cadre d’un financement via le Compte Personnel de
                Formation (CPF) :
              </Paragraph>
              <List
                items={[
                  "l’inscription est réalisée via la plateforme officielle « Mon Compte Formation »,",
                  "la validation du dossier par l’apprenant vaut engagement contractuel.",
                ]}
              />
              <Paragraph>
                Toute absence non justifiée, abandon ou non-respect des
                engagements peut entraîner :
              </Paragraph>
              <List
                items={[
                  "l’annulation du financement,",
                  "l’obligation pour l’apprenant de régler personnellement les sommes dues.",
                ]}
              />
        </section>

        {/* Section 7 : Droit de rétractation */}
        <section id="retractation">
          <h3>7. Droit de rétractation (CPF - Particuliers)</h3>
            <Paragraph>Conformément à la réglementation CPF :</Paragraph>
            <List
              items={[
                "le bénéficiaire dispose d’un délai de rétractation de 14 jours après validation de l’inscription,",
                "aucun frais ne peut être retenu pendant ce délai.",
              ]}
            />
            <Paragraph>
              Passé ce délai, toute annulation est soumise aux règles du CPF et
              aux conditions prévues par la plateforme Mon Compte Formation.
            </Paragraph>
        </section>

        {/* Section 8 : Annulation - Report - Abandon */}
        <section id="annulation">
          <h3>8. Annulation - Report - Abandon</h3>
            <h2>8.1 Annulation par le Client</h2>
              <List
                items={[
                  "Annulation avant le début de la formation : selon les conditions du contrat ou du financeur",
                  "Abandon en cours de formation : facturation au prorata des heures réalisées, selon les règles applicables (CPF / OPCO / autofinancement)",
                ]}
              />

            <h2>8.2 Annulation par Learning Pro</h2>
              <Paragraph>
                Learning Pro se réserve le droit d’annuler ou reporter une
                formation notamment en cas :
              </Paragraph>
              <List
                items={[
                  "d’effectif insuffisant,",
                  "de force majeure,",
                  "de circonstances exceptionnelles.",
                ]}
              />
              <Paragraph>
                Dans ce cas, les sommes versées sont remboursées ou reportées.
              </Paragraph>
        </section>

        {/* Section 9 : Obligation des parties */}
        <section id="obligations">
          <h3>9. Obligation des parties</h3>
            <h2>9.1 Obligations du Client</h2>
              <Paragraph>Le Client s’engage à :</Paragraph>
              <List
                items={[
                  "suivre la formation avec assiduité,",
                  "respecter le règlement intérieur,",
                  "fournir les justificatifs demandés,",
                  "ne pas diffuser les contenus pédagogiques.",
                ]}
              />
              <Paragraph>
                Tout manquement pourra entraîner une exclusion sans
                remboursement.
              </Paragraph>

            <h2>9.2 Obligations de Learning Pro</h2>
              <Paragraph>Learning Pro s’engage à :</Paragraph>
              <List
                items={[
                  "assurer la formation conformément au programme,",
                  "mettre à disposition les moyens pédagogiques nécessaires,",
                  "assurer le suivi et l’évaluation des acquis,",
                  "délivrer les attestations ou certificats prévus.",
                ]}
              />
        </section>

        {/* Section 10 : Propriété intellectuelle */}
        <section id="propriete">
          <h3>10. Propriété intellectuelle</h3>
            <Paragraph>
              Les supports, contenus, méthodes et outils pédagogiques sont
              protégés par le droit de la propriété intellectuelle.
            </Paragraph>
            <Paragraph>
              Toute reproduction ou diffusion sans autorisation écrite est
              strictement interdite.
            </Paragraph>
        </section>

        {/* Section 11 : Responsabilité */}
        <section id="responsabilite">
          <h3>11. Responsabilité</h3>
            <Paragraph>
              Learning Pro est tenu à une obligation de moyens.
            </Paragraph>
            <Paragraph>
              Sa responsabilité ne saurait être engagée en cas :
            </Paragraph>
            <List
              items={[
                "de mauvaise utilisation des contenus,",
                "d’interruption technique indépendante de sa volonté,",
                "de force majeure.",
              ]}
            />
            <Paragraph>
              La responsabilité est limitée au montant de la formation
              concernée, dans les limites légales.
            </Paragraph>
          </section>

        {/* Section 12 : Réclamations - Médiation */}
        <section id="reclamations">
          <h3>12. Réclamations - Médiation</h3>
            <h2>12.1 Réclamation</h2>
              <Paragraph>Toute réclamation doit être adressée à :</Paragraph>
              <Paragraph>
                <ExternalLink
                  href="mailto:contact@learning-pro.com"
                  variant="email"
                >
                  contact@learning-pro.com
                </ExternalLink>
              </Paragraph>

            <h2>12.2 Médiation (B2C)</h2>
              <Paragraph>
                Conformément au Code de la consommation, le Client particulier
                peut saisir gratuitement le médiateur de la consommation :
              </Paragraph>
              <Paragraph>[Nom du médiateur – coordonnées complètes]</Paragraph>
          </section>

        {/* Section 13 : Droit applicable - Litiges */}
        <section id="litiges">
          <h3>13. Droit applicable - Litiges</h3>
            <Paragraph>
              Les présentes CGV sont soumises au droit français.
            </Paragraph>
            <Paragraph>
              B2C : le consommateur peut saisir la juridiction de son choix
            </Paragraph>
            <Paragraph>B2B : litiges soumis aux tribunaux compétents</Paragraph>
          </section>

        {/* Section 14 : Dispositions finales */}
        <section id="dispositions">
          <h3>14. Dispositions finales</h3>
            <Paragraph>
              Les présentes CGV prévalent sur tout autre document.
            </Paragraph>
            <Paragraph>
              Learning Pro se réserve le droit de les modifier à tout moment.
            </Paragraph>
            <Paragraph>
              Les CGV applicables sont celles en vigueur à la date de
              l’inscription.
            </Paragraph>
          </section>
      </div>
    </LegalLayout>
  );
};

export default CgvPage;
