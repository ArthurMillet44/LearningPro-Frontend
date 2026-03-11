/**
 * Politique de confidentialité page component.
 * Décrit la collecte, l'utilisation et la protection des données personnelles.
 * Conforme au RGPD.
 */

import type { FC } from "react";
import PageHeader from "../../components/common/PageHeader/PageHeader";
import ContentSection from "../../components/common/ContentSection/ContentSection";
import Article from "../../components/common/Article/Article";
import Paragraph from "../../components/common/Paragraph/Paragraph";
import ExternalLink from "../../components/common/ExternalLink/ExternalLink";
import styles from "./PolitiqueConfidentialite.module.css";
import { AnimatedSection } from "../../components/common/AnimatedSection/AnimatedSection";

const PolitiqueConfidentialite: FC = () => {
  return (
    <div>
      <PageHeader title="Politique de confidentialité" />

      <ContentSection
        maxWidth="medium"
        className={styles.politiqueConfidentialitePage}
      >
        <AnimatedSection>
          <Article title="Préambule">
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
          </Article>
        </AnimatedSection>

        <AnimatedSection>
          <Article title="Responsable du traitement">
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
          </Article>
        </AnimatedSection>

        <AnimatedSection>
          <Article title="Données collectées">
            <Paragraph>
              Les données personnelles susceptibles d’être collectées sur le
              Site sont les suivantes :
            </Paragraph>
            <Paragraph>
              • Nom et prénom
              <br />
              • Adresse e-mail
              <br />
              • Numéro de téléphone (le cas échéant)
              <br />• Données de navigation (cookies, adresse IP, logs)
            </Paragraph>
            <Paragraph>
              Ces données sont collectées notamment lors de l’utilisation du
              formulaire de contact ou de la navigation sur le Site.
            </Paragraph>
          </Article>
        </AnimatedSection>

        <AnimatedSection>
          <Article title="Finalités du traitement">
            <Paragraph>
              Les données personnelles collectées sont utilisées pour :
            </Paragraph>
            <Paragraph>
              • Répondre aux demandes envoyées via le formulaire de contact
              <br />
              • Améliorer l’expérience utilisateur
              <br />
              • Assurer la sécurité du Site
              <br />• Respecter les obligations légales
            </Paragraph>
          </Article>
        </AnimatedSection>

        <AnimatedSection>
          <Article title="Durée de conservation">
            <Paragraph>
              Les données personnelles sont conservées uniquement pour la durée
              nécessaire aux finalités pour lesquelles elles ont été collectées,
              sauf obligation légale contraire.
            </Paragraph>
          </Article>

          <Article title="Droits des utilisateurs">
            <Paragraph>
              Conformément au Règlement Général sur la Protection des Données
              (RGPD), l’Utilisateur dispose des droits suivants :
            </Paragraph>
            <Paragraph>
              • Droit d’accès
              <br />
              • Droit de rectification
              <br />
              • Droit à l’effacement
              <br />
              • Droit à la limitation du traitement
              <br />
              • Droit d’opposition
              <br />• Droit à la portabilité des données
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
          </Article>
        </AnimatedSection>

        <AnimatedSection>
          <Article title="Cookies">
            <Paragraph>
              Le Site peut utiliser des cookies afin d’améliorer l’expérience de
              navigation et de réaliser des statistiques de visite.
            </Paragraph>
            <Paragraph>
              L’Utilisateur peut configurer son navigateur pour refuser les
              cookies ou être informé de leur utilisation.
            </Paragraph>
          </Article>
        </AnimatedSection>

        <AnimatedSection>
          <Article title="Sécurité">
            <Paragraph>
              Learning Pro met en œuvre toutes les mesures techniques et
              organisationnelles appropriées afin de garantir la sécurité et la
              confidentialité des données personnelles.
            </Paragraph>
          </Article>
        </AnimatedSection>

        <AnimatedSection>
          <Article title="Modification de la politique">
            <Paragraph>
              La présente politique de confidentialité peut être modifiée à tout
              moment. La version en vigueur est celle publiée sur le Site.
            </Paragraph>
          </Article>
        </AnimatedSection>
      </ContentSection>
    </div>
  );
};

export default PolitiqueConfidentialite;
