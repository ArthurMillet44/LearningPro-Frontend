import type { FC } from "react";
import { ArrowRight } from "lucide-react";
import { useCourses } from "../../hooks/useCourses";
import HeroSection from "../../components/common/HeroSection/HeroSection";
import LinkButton from "../../components/common/LinkButton/LinkButton";
import StatsSection from "../../components/home/StatsSection/StatsSection";
import PillarsSection from "../../components/home/PillarsSection/PillarsSection";
import ApproachesSection from "../../components/home/ApproachesSection/ApproachesSection";
import FeaturedSection from "../../components/home/FeaturedSection/FeaturedSection";
import TestimonialSection from "../../components/home/TestimonialSection/TestimonialSection";
import CtaSection from "../../components/home/CtaSection/CtaSection";
import heroImg from "../../assets/hero-pedagogy.jpg";
import styles from "./HomePage.module.css";

const heroBadges = ["Qualiopi certifié", "Finançable OPCO", "Présentiel & distanciel"];

const heroCtas = (
  <>
    <LinkButton to="/formations" variant="primary" size="lg">
      Découvrir nos formations <ArrowRight size={16} />
    </LinkButton>
    <LinkButton to="/contact" variant="outline" size="lg">
      Parler à un expert
    </LinkButton>
  </>
);

const HomePage: FC = () => {
  const { courses, loading } = useCourses();

  return (
    <div className={styles.page}>
      <HeroSection
        eyebrow="Ingénierie pédagogique"
        title={<>Concevez des formations qui <em>transforment</em>.</>}
        description="LearningPro accompagne les organisations exigeantes dans la conception de dispositifs d'apprentissage à fort impact. Méthode, pédagogie, mesure des résultats."
        image={heroImg}
        imageAlt="Ingénierie pédagogique — LearningPro"
        ctas={heroCtas}
        badges={heroBadges}
      />
      <StatsSection />
      <PillarsSection />
      <ApproachesSection />
      <FeaturedSection courses={courses} loading={loading} />
      <TestimonialSection />
      <CtaSection />
    </div>
  );
};

export default HomePage;
