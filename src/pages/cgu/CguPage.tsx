import type { FC } from "react";
import { Link } from "react-router-dom";
import LegalLayout from "../../components/common/LegalLayout/LegalLayout";
import Paragraph from "../../components/common/Paragraph/Paragraph";
import List from "../../components/common/List/List";

export const CguPage: FC = () => {
  return (
    <LegalLayout
      eyebrow="Légal"
      title="Conditions générales d'utilisation"
      lastUpdated="14/01/2026"
    >
      <div>
        <section id="definitions">
          <h3>1. Définitions</h3>
          <Paragraph>
            <strong>Site :</strong> désigne le site internet animé par
            l’Editeur, accessible à l’adresse{' '}
            <a href="https://www.learning-pro.com" target="_blank" rel="noopener noreferrer">
              www.learning-pro.com
            </a>{' '}
            et permettant aux utilisateurs et annonceurs d’accéder aux
            Services.
          </Paragraph>

          <Paragraph>
            <strong>Services :</strong> désigne les services mis à disposition
            des utilisateurs via le Site, à savoir :
          </Paragraph>
            <List
                items={[
                  "Formations professionnelles",
                  "Services d'accompagnement et de conseil",
                  "Création de ressources pédagogiques",
                ]}
              />

          <Paragraph>
            <strong>Utilisateur :</strong> désigne tout visiteur et
            utilisateur connecté, ayant accès aux Services via le Site.
          </Paragraph>

          <Paragraph>
            <strong>Éditeur :</strong> désigne l’entreprise Learning Pro,
            telle qu’identifiée dans les <Link to="/mentions-legales">mentions légales du site</Link>.
          </Paragraph>
        </section>

        <section id="acceptation">
          <h3>2. Acceptation des CGU</h3>
          <Paragraph>
            L'utilisation du Site et de ses sous-domaines implique
            l'acceptation pleine et entière des présentes CGU. Learning Pro se
            réserve le droit de les modifier à tout moment.
          </Paragraph>
          <Paragraph>Le site permet de :</Paragraph>
          <List
            items={[
              "Présenter nos formations et services",
              "S'inscrire en ligne aux formations",
              "Accéder à la plateforme LMS Moodle (apprenants inscrits)",
              "Acheter des ressources pédagogiques",
              "Consulter le blog et les actualités",
            ]}
          />
        </section>

        <section id="compte-utilisateur">
          <h3>3. Compte utilisateur</h3>
          <h2>3.1 Création de compte</h2>
          <Paragraph>
            L'accès à certains services nécessite la création d'un compte
            avec des informations exactes et complètes.
          </Paragraph>

          <h2>3.2 Identifiants</h2>
          <Paragraph>
            Vous êtes responsable de la confidentialité de votre mot de
            passe. Toute utilisation de votre compte est présumée faite par
            vous.
          </Paragraph>

          <h2>3.3 Suppression</h2>
          <Paragraph>
            Nous pouvons suspendre votre compte en cas de non-respect des
            CGU, d'informations fausses ou de non-paiement. Vous pouvez
            demander la suppression de votre compte à tout moment.
          </Paragraph>
        </section>

        <section id="services-proposes">
          <h3>4. Services proposés</h3>
          <List
            items={[
              "Formations professionnelles",
              "Services d'accompagnement et de conseil",
              "Création de ressources pédagogiques",
            ]}
          />
          <Paragraph>
            Les conditions commerciales (prix, paiement, annulation) sont
            régies par nos <Link to="/cgv">Conditions Générales de Vente (CGV)</Link>.
          </Paragraph>
        </section>

        <section id="moodle">
          <h3>5. Plateforme LMS Moodle</h3>
          <Paragraph>
            Les apprenants inscrits reçoivent leurs accès par email. Vous vous
            engagez à :
          </Paragraph>
          <List
            items={[
              "Ne pas partager vos identifiants",
              "Ne pas télécharger ou diffuser les contenus sans autorisation",
              "Respecter les autres utilisateurs",
            ]}
          />
          <Paragraph>
            L'accès reste actif pendant la formation et la période définie
            dans les <Link to="/cgv">CGV</Link>.
          </Paragraph>
        </section>

        <section id="propriete-intellectuelle">
          <h3>6. Propriété intellectuelle</h3>
          <Paragraph>
            Tous les contenus du Site et de la plateforme LMS (textes, images,
            vidéos, cours, logos) sont protégés par le droit d'auteur.
          </Paragraph>
          <Paragraph>
            Toute utilisation, reproduction, diffusion, commercialisation,
            modification de toute ou partie du Site, sans autorisation
            expresse de l’Editeur est prohibée et pourra entraîner des actions
            et poursuites judiciaires telles que prévues par la règlementation
            et la loi françaises en vigueur.
          </Paragraph>
        </section>

        <section id="donnees-personnelles">
          <h3>7. Données personnelles</h3>
          <Paragraph>
            Dans le cadre de l’utilisation du Site et/ou des Services,
            l’Éditeur est amené à collecter et traiter des données à caractère
            personnel concernant l’Utilisateur.
          </Paragraph>
          <Paragraph>
            Ces traitements sont effectués conformément à la réglementation
            applicable en matière de protection des données personnelles, et
            notamment au Règlement (UE) 2016/679 du 27 avril 2016 (dit « RGPD »)
            et à la loi n°78-17 du 6 janvier 1978 modifiée.
          </Paragraph>
          <Paragraph>
            Les modalités de collecte, de traitement, de conservation et de
            protection des données personnelles, ainsi que les droits dont
            disposent les Utilisateurs à ce titre, sont détaillées dans la{' '}
            <Link to="/Paragrapholitique-confidentialite">Politique de confidentialité</Link>.
          </Paragraph>
          <Paragraph>L’Utilisateur est invité à la consulter attentivement.</Paragraph>
        </section>

        <section id="cookies">
          <h3>8. Cookies</h3>
          <Paragraph>
            Lors de la navigation sur le Site, des cookies et autres traceurs
            peuvent être déposés sur le terminal de l’Utilisateur.
          </Paragraph>
          <Paragraph>
            Ces cookies permettent notamment d’assurer le bon fonctionnement
            du Site, d’en mesurer l’audience et, le cas échéant, d’améliorer
            l’expérience utilisateur.
          </Paragraph>
          <Paragraph>
            Les modalités d’utilisation des cookies (finalités, durée de
            conservation, paramètres de gestion du consentement) sont
            détaillées dans la <Link to="/Paragrapholitique-cookies">Politique de cookies</Link>.
          </Paragraph>
          <Paragraph>L’Utilisateur est invité à la consulter afin d’en savoir plus sur la gestion des cookies.</Paragraph>
        </section>

        <section id="obligations">
          <h3>9. Vos obligations</h3>
          <h2>9.1 Vos engagements</h2>
          <Paragraph>Vous vous engagez à :</Paragraph>
          <List
            items={[
              "Utiliser le Site de manière loyale",
              "Fournir des informations exactes",
              "Ne pas perturber le fonctionnement du Site",
              "Respecter la propriété intellectuelle",
            ]}
          />

          <h2>9.2 Interdictions</h2>
          <Paragraph>Vous ne pouvez pas :</Paragraph>
          <List
            items={[
              "Faire un usage illégal ou frauduleux du Site",
              "Diffuser des contenus illicites",
              "Reproduire des contenus sans autorisation",
              "Partager vos identifiants",
            ]}
          />
        </section>

        <section id="responsabilite">
          <h3>10. Limitation de responsabilité</h3>
          <Paragraph>
            L’Editeur met tout en œuvre pour assurer l’exactitude et la mise à
            jour des informations diffusées sur le Site. Toutefois, l’Editeur
            ne peut garantir l’absence d’erreurs, d’omissions ou
            d’indisponibilités temporaires du Site.
          </Paragraph>
          <Paragraph>
            L’accès au site peut être interrompu à tout moment pour des
            raisons de maintenance, de sécurité ou en cas de force majeure.
          </Paragraph>
          <Paragraph>
            L’Editeur ne saurait être tenu responsable des dommages directs ou
            indirects résultant de l’utilisation du Site, dans la limite des
            dispositions légales applicables.
          </Paragraph>
          <Paragraph>La responsabilité de l’Editeur ne pourra en aucun cas être engagée en cas de :</Paragraph>
          <List
            items={[
              "dysfonctionnements techniques indépendants de sa volonté,",
              "contamination par des virus ou logiciels malveillants,",
              "utilisation du Site non conforme aux présentes CGU,",
              "contenus des sites tiers accessibles via des liens hypertextes.",
            ]}
          />
        </section>

        <section id="litiges">
          <h3>11. Litiges</h3>
          <Paragraph>Pour toute réclamation :</Paragraph>
          <Paragraph>
            <a href="mailto:contact@learning-pro.com" target="_blank" rel="noopener noreferrer">contact@learning-pro.com</a>
          </Paragraph>
          <Paragraph>
            En cas de litige non résolu à l'amiable, vous pouvez saisir
            gratuitement un médiateur de la consommation : [Coordonnées du
            médiateur - à compléter]
          </Paragraph>
          <Paragraph>Le droit applicable est le droit français.</Paragraph>
        </section>

        <section id="dispositions-finales">
          <h3>12. Dispositions finales</h3>
          <Paragraph>Ces CGU constituent l'intégralité de l'accord concernant l'utilisation du Site.</Paragraph>
          <Paragraph>Si une clause est invalide, les autres restent applicables.</Paragraph>
          <Paragraph>L’Editeur peut modifier ces CGU à tout moment (version en vigueur : celle du jour de connexion).</Paragraph>
        </section>
      </div>
    </LegalLayout>
  );
};

export default CguPage;
