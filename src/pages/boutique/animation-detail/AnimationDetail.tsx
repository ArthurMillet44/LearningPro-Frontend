import { useMemo } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Clock, MapPin, BadgeCheck } from "lucide-react";
import { useAnimations } from "../../../hooks/useAnimations";
import type { Animation } from "../../../types/animation";
import { displayProgramme, displayCpf } from "../../../types/animation";
import LoadingScreen from "../../../components/common/LoadingScreen/LoadingScreen";
import HeroSection from "../../../components/common/HeroSection/HeroSection";
import DetailBreadcrumb from "../../../components/common/DetailNavbar/DetailNavbar";
import DetailPageLayout from "../../../components/common/DetailPageLayout/DetailPageLayout";
import DetailNotFound from "../../../components/common/DetailNotFound/DetailNotFound";
import BulletSection from "../../../components/common/DetailProgramSection/DetailProgram";
import InfoPill from "../../../components/formation-detail/InfoPill/InfoPill";
import PracticalRow from "../../../components/formation-detail/PracticalRow/PracticalRow";
import ContentSection from "../../../components/formation-detail/ContentSection/ContentSection";
import PurchaseCard from "../../../components/formation-detail/PurchaseCard/PurchaseCard";
import styles from "./AnimationDetail.module.css";

export default function AnimationDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { animations, loading } = useAnimations();

  const animation = useMemo<Animation | undefined>(
    () => animations.find((a) => a.id === Number(id)),
    [id, animations],
  );

  if (loading) return <LoadingScreen text="Chargement de l'animation…" />;

  if (!animation) {
    return (
      <DetailNotFound
        title="Animation introuvable"
        description="Cette animation n'existe pas ou n'est plus disponible."
        backTo="/boutique"
        backLabel="Retour à la boutique"
      />
    );
  }

  const programmeBullets = displayProgramme(animation.programme);

  const textSections = [
    { title: "Méthode pédagogique", text: animation.teachingMethod },
    { title: "Public visé", text: animation.targetAudience },
  ].filter((s): s is { title: string; text: string } => Boolean(s.text));

  const heroDescription = animation.teachingMethod
    ? animation.teachingMethod.split(/(?<=[.?!])\s+/)[0]
    : "Découvrez le détail de cette animation.";

  return (
    <main>
      <DetailBreadcrumb
        backTo="/boutique"
        backLabel="Boutique"
        current={animation.title}
      />

      <HeroSection
        eyebrow="Animation"
        title={animation.title}
        description={heroDescription}
        borderBottom
        compact
        rightContent={
          <PurchaseCard
            price={animation.price}
            onInscription={() => navigate("/contact")}
            actionLabel="Acheter maintenant"
          />
        }
        ctas={
          <div className={styles.heroPills}>
            {animation.duration && (
              <InfoPill icon={Clock} label={animation.duration} />
            )}
            {animation.modality && (
              <InfoPill icon={MapPin} label={animation.modality} />
            )}
            <InfoPill
              icon={BadgeCheck}
              label={displayCpf(animation.cpfEligible)}
            />
          </div>
        }
      />

      <DetailPageLayout
        main={
          <>
            {programmeBullets.length > 0 && (
              <BulletSection title="Au programme" bullets={programmeBullets} />
            )}
            {textSections.map((s) => (
              <ContentSection key={s.title} title={s.title} text={s.text} />
            ))}
            {programmeBullets.length === 0 && textSections.length === 0 && (
              <p className={styles.emptyContent}>
                Le détail de cette animation sera disponible prochainement.
              </p>
            )}
          </>
        }
        side={
          <>
            <h3 className={styles.sideTitle}>Informations pratiques</h3>
            {animation.duration && (
              <PracticalRow label="Durée" value={animation.duration} />
            )}
            {animation.modality && (
              <PracticalRow label="Modalité" value={animation.modality} />
            )}
            <PracticalRow
              label="CPF"
              value={displayCpf(animation.cpfEligible)}
            />
            {animation.maxParticipants && (
              <PracticalRow
                label="Effectif"
                value={animation.maxParticipants}
              />
            )}
            {animation.sessions && (
              <PracticalRow label="Sessions" value={animation.sessions} />
            )}
            {animation.reference && (
              <PracticalRow label="Référence" value={animation.reference} />
            )}
          </>
        }
      />
    </main>
  );
}
