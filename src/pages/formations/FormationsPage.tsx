import { useMemo, useState } from "react";
import type { FC } from "react";
import { useNavigate } from "react-router-dom";
import { useCourses } from "../../hooks/useCourses";
import LoadingScreen from "../../components/common/LoadingScreen/LoadingScreen";
import Card from "../../components/common/Card/Card";
import SearchBar from "../../components/common/SearchBar/SearchBar";
import HeroSection from "../../components/common/HeroSection/HeroSection";
import heroImg from "../../assets/hero-pedagogy.jpg";
import styles from "./FormationsPage.module.css";

type Sort = "default" | "price-asc" | "price-desc";

const FormationsPage: FC = () => {
  const { courses, loading, error } = useCourses();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<Sort>("default");

  const filtered = useMemo(() => {
    let list = courses;
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter((c) => c.title.toLowerCase().includes(q));
    }
    if (sort === "price-asc")
      list = [...list].sort(
        (a, b) => parseFloat(a.price) - parseFloat(b.price),
      );
    if (sort === "price-desc")
      list = [...list].sort(
        (a, b) => parseFloat(b.price) - parseFloat(a.price),
      );
    return list;
  }, [courses, query, sort]);

  return (
    <div>
      <HeroSection
        eyebrow="Formations"
        title="Nos formations"
        description="Formations certifiantes conçues pour développer vos compétences et faire grandir vos équipes."
        image={heroImg}
        imageAlt="Illustration des formations LearningPro"
        borderBottom
        compact
      />

      {/* Barre de filtres sticky */}
      <section className={styles.filtersBar}>
        <div className={styles.container}>
          <div className={styles.filtersInner}>
            <SearchBar
              onChange={setQuery}
              placeholder="Rechercher…"
              ariaLabel="Rechercher une formation"
            />
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className={styles.sortSelect}
              aria-label="Trier les formations"
            >
              <option value="default">Tri</option>
              <option value="price-asc">Prix croissant</option>
              <option value="price-desc">Prix décroissant</option>
            </select>
          </div>
        </div>
      </section>

      {/* Grille */}
      <section className={styles.gridSection}>
        <div className={styles.container}>
          {loading && <LoadingScreen text="Chargement des formations…" />}

          {error && (
            <p className={styles.errorMsg}>
              Erreur lors du chargement des formations : {error.message}
            </p>
          )}

          {!loading && !error && filtered.length === 0 && (
            <p className={styles.emptyMsg}>Aucun résultat.</p>
          )}

          {!loading && !error && filtered.length > 0 && (
            <div className={styles.grid}>
              {filtered.map((course) => (
                <Card
                  key={course.moodleCourseId}
                  title={course.title}
                  price={`${course.price} €`}
                  duration={`${course.duration} heures`}
                  targetAudience={course.targetAudience}
                  onNavigate={() =>
                    navigate(`/formations/${course.moodleCourseId}`)
                  }
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default FormationsPage;
