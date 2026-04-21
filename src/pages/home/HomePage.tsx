import type { FC } from "react";
import { useCourses } from "../../hooks/useCourses";
import HeroSection from "../../components/home/HeroSection/HeroSection";
import StatsSection from "../../components/home/StatsSection/StatsSection";
import PillarsSection from "../../components/home/PillarsSection/PillarsSection";
import ApproachesSection from "../../components/home/ApproachesSection/ApproachesSection";
import FeaturedSection from "../../components/home/FeaturedSection/FeaturedSection";
import TestimonialSection from "../../components/home/TestimonialSection/TestimonialSection";
import CtaSection from "../../components/home/CtaSection/CtaSection";
import styles from "./HomePage.module.css";

const HomePage: FC = () => {
  const { courses, loading } = useCourses();

  return (
    <div className={styles.page}>
      <HeroSection />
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
