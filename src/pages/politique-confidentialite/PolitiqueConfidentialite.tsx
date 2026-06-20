import type { FC } from "react";
import LegalLayout from "../../components/common/LegalLayout/LegalLayout";
import Paragraph from "../../components/common/Paragraph/Paragraph";
import ExternalLink from "../../components/common/ExternalLink/ExternalLink";
import List from "../../components/common/List/List";

const PolitiqueConfidentialite: FC = () => {
  return (
    <LegalLayout
      eyebrow="Légal"
      title="Politique de confidentialité"
      lastUpdated="30/01/2026"
    >
      <div>
        <section>
          <h3>Préambule</h3>
          <Paragraph>En vigueur au 30/01/2026</Paragraph>
          <Paragraph>
            La présente politique de confidentialité a pour objectif
            d’informer les utilisateurs du site{" "}
            <ExternalLink href="https://www.learning-pro.com">
              www.learning-pro.com
            </ExternalLink>{" "}
            des modalités de collecte, d’utilisation et de protection de leurs
            données personnelles.
          </Paragraph>
          <Paragraph>
            En naviguant sur le Site, l’Utilisateur reconnaît avoir pris
            connaissance de la présente politique et l’accepter sans réserve.
          </Paragraph>
        </section>

        <section>
          <h3>Responsable du traitement</h3>
            <Paragraph>
              Le responsable du traitement des données personnelles est
              <strong> Learning Pro</strong>, entreprise individuelle, dont le
              siège social est situé au ADRESSE.
            </Paragraph>
            <Paragraph>
              Adresse e-mail :{" "}
              <ExternalLink
                href="mailto:latifa.lhami@learning-pro.com"
                variant="email"
              >
                latifa.lhami@learning-pro.com
              </ExternalLink>
            </Paragraph>
          </section>

          <section>
            <h3>Données collectées</h3>
            <Paragraph>
              Les données personnelles susceptibles d’être collectées sur le
              Site sont les suivantes :
            </Paragraph>
            <Paragraph>
              <List
                items={[
                  "Nom et prénom",
                  "Adresse e-mail",
                  "Numéro de téléphone (le cas échéant)",
                  "Données de navigation (cookies, adresse IP, logs)",
                ]}
              />
            </Paragraph>
            <Paragraph>
              Ces données sont collectées notamment lors de l’utilisation du
              formulaire de contact ou de la navigation sur le Site.
            </Paragraph>
          </section>

          <section>
            <h3>Finalités du traitement</h3>
            <Paragraph>
              Les données personnelles collectées sont utilisées pour :
            </Paragraph>
            <Paragraph>
              <List
                items={[
                  "Répondre aux demandes envoyées via le formulaire de contact",
                  "Améliorer l’expérience utilisateur",
                  "Assurer la sécurité du Site",
                  "Respecter les obligations légales",
                ]}
              />
            </Paragraph>
          </section>

          <section>
            <h3>Durée de conservation</h3>
            <Paragraph>
              Les données personnelles sont conservées uniquement pour la durée
              nécessaire aux finalités pour lesquelles elles ont été collectées,
              sauf obligation légale contraire.
            </Paragraph>
          </section>

            <section>
              <h3>Droits des utilisateurs</h3>
            <Paragraph>
              Conformément au Règlement Général sur la Protection des Données
              (RGPD), l’Utilisateur dispose des droits suivants :
            </Paragraph>
            <Paragraph>
              <List
                items={[
                  "Droit d’accès",
                  "Droit de rectification",
                  "Droit à l’effacement",
                  "Droit à la limitation du traitement",
                  "Droit d’opposition",
                  "Droit à la portabilité des données",
                ]}
              />
            </Paragraph>
            <Paragraph>
              L’Utilisateur peut exercer ses droits en contactant :{" "}
              <ExternalLink
                href="mailto:latifa.lhami@learning-pro.com"
                variant="email"
              >
                latifa.lhami@learning-pro.com
              </ExternalLink>
            </Paragraph>
          </section>

          <section>
            <h3>Cookies</h3>
            <Paragraph>
              Le Site utilise uniquement des cookies strictement nécessaires à
              son fonctionnement. Ces cookies permettent de maintenir la session
              de l’Utilisateur et d’assurer la sécurité de son authentification.
            </Paragraph>
            <Paragraph>
              Ces cookies étant indispensables au fonctionnement du Site, ils
              sont exemptés de recueil du consentement conformément aux
              recommandations de la CNIL.
            </Paragraph>
            <Paragraph>
              Leur désactivation via le navigateur entraînerait une
              impossibilité de se connecter au Site.
            </Paragraph>
          </section>

          <section>
            <h3>Sécurité</h3>
            <Paragraph>
              Learning Pro met en œuvre toutes les mesures techniques et
              organisationnelles appropriées afin de garantir la sécurité et la
              confidentialité des données personnelles.
            </Paragraph>
          </section>

          <section>
            <h3>Modification de la politique</h3>
              <Paragraph>
                La présente politique de confidentialité peut être modifiée à tout
                moment. La version en vigueur est celle publiée sur le Site.
              </Paragraph>
          </section>
        </div>
      </LegalLayout>
  );
};

export default PolitiqueConfidentialite;
