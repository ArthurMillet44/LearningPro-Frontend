/**
 * Mentions légales page component.
 * Affiche les informations légales obligatoires pour le site web.
 * Utilise des composants communs pour la mise en page et le style.
 */

import type { FC } from "react";
import PageHeader from "../../components/common/PageHeader/PageHeader";
import ContentSection from "../../components/common/ContentSection/ContentSection";
import Article from "../../components/common/Article/Article";
import Paragraph from "../../components/common/Paragraph/Paragraph";
import ExternalLink from "../../components/common/ExternalLink/ExternalLink";
import InternalLink from "../../components/common/InternalLink/InternalLink";
import styles from "./MentionsLegales.module.css";
import { AnimatedSection } from "../../components/common/AnimatedSection/AnimatedSection";

const MentionsLegales: FC = () => {
  return (
    <div>
      <PageHeader title="Mentions légales" />

      <ContentSection maxWidth="medium" className={styles.mentionsLegalesPage}>
        <AnimatedSection>
          <Article title="Préambule">
            <Paragraph>En vigueur au 30/01/2026</Paragraph>
            <Paragraph>
              Conformément aux dispositions de la loi n°2004-575 du 21 juin 2004
              pour la Confiance en l'économie numérique, il est porté à la
              connaissance des utilisateurs et visiteurs (ci-après «
              l’Utilisateur ») du site{" "}
              <ExternalLink href="https://www.learning-pro.com">
                www.learning-pro.com
              </ExternalLink>{" "}
              (ci-après « le Site ») les présentes mentions légales.
            </Paragraph>
            <Paragraph>
              La connexion et la navigation sur le Site par l’Utilisateur
              impliquent l'acceptation intégrale et sans réserve des présentes
              mentions légales.
            </Paragraph>
          </Article>
        </AnimatedSection>

        <AnimatedSection>
          <Article title="Édition du site">
            <Paragraph>
              L'édition du Site est assurée par <strong>Learning Pro</strong>,
              entreprise individuelle enregistrée au RCS sous le numéro
              000000000 dont le siège social est situé au ADRESSE.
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
            <Paragraph>Directeur de la publication : Latifa Lhami</Paragraph>
          </Article>
        </AnimatedSection>

        <AnimatedSection>
          <Article title="Hébergeur">
            <Paragraph>
              L’hébergeur du site est la société Clever Cloud SAS, dont le siège
              social est situé au 4 Rue Voltaire, 44000 Nantes.
            </Paragraph>
            <Paragraph>Téléphone : 02 85 52 07 69</Paragraph>
            <Paragraph>
              Adresse e-mail :{" "}
              <ExternalLink
                href="mailto:support@clever-cloud.com"
                variant="email"
              >
                support@clever-cloud.com
              </ExternalLink>
            </Paragraph>
          </Article>
        </AnimatedSection>

        <AnimatedSection>
          <Article title="Informations complémentaires">
            <Paragraph>
              Pour plus d'informations, se reporter aux{" "}
              <InternalLink to="/cgu">CGU</InternalLink> du site{" "}
              <ExternalLink href="https://www.learning-pro.com">
                www.learning-pro.com
              </ExternalLink>{" "}
              accessibles depuis la rubrique "CGU".
            </Paragraph>
            <Paragraph>
              Pour plus d'informations, se reporter aux{" "}
              <InternalLink to="/cgv">CGV</InternalLink> du site{" "}
              <ExternalLink href="http://www.learning-pro.com">
                www.learning-pro.com
              </ExternalLink>{" "}
              accessibles depuis la rubrique "CGV".
            </Paragraph>
            <Paragraph>
              Pour plus d'informations en matière de protection des données à
              caractère personnel, se reporter à la{" "}
              <InternalLink to="/politique-confidentialite">
                Politique de confidentialité des données
              </InternalLink>{" "}
              du site{" "}
              <ExternalLink href="http://www.learning-pro.com">
                www.learning-pro.com
              </ExternalLink>{" "}
              accessibles depuis la rubrique "Politique de confidentialité".
            </Paragraph>
            <Paragraph>
              Pour plus d'informations en matière de cookies, se reporter à la{" "}
              <InternalLink to="/politique-cookies">
                Politique de cookies
              </InternalLink>{" "}
              du site{" "}
              <ExternalLink href="http://www.learning-pro.com">
                www.learning-pro.com
              </ExternalLink>{" "}
              accessibles depuis la rubrique "Politique de cookies".
            </Paragraph>
          </Article>
        </AnimatedSection>
      </ContentSection>
    </div>
  );
};

export default MentionsLegales;
