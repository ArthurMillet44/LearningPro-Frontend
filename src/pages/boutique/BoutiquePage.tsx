import { useMemo, useState } from "react";
import type { FC } from "react";
import { useNavigate } from "react-router-dom";
import { useCourses } from "../../hooks/useCourses";
import LoadingScreen from "../../components/common/LoadingScreen/LoadingScreen";
import Card from "../../components/common/Card/Card";
import SearchBar from "../../components/common/SearchBar/SearchBar";
import HeroSection from "../../components/common/HeroSection/HeroSection";
import heroImg from "../../assets/hero-pedagogy.jpg";
import { useAnimations } from "../../hooks/useAnimations";
import { useRole } from "../../hooks/useRole";
import AdminAnimationsPanel from "../../components/boutique/AdminAnimationsPanel/AdminAnimationsPanel";
import styles from "./BoutiquePage.module.css";

type Filter = "all" | "formations" | "animations";
type Sort = "default" | "price-asc" | "price-desc";

const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "Tout" },
  { id: "formations", label: "Formations" },
  { id: "animations", label: "Animations" },
];

const BoutiquePage: FC = () => {
  const { courses, loading, error } = useCourses();
  const {
    animations,
    loading: animationsLoading,
    error: animationsError,
    refetch,
  } = useAnimations();
  const { isAdmin } = useRole();
  const navigate = useNavigate();

  const [activeFilter, setActiveFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<Sort>("default");

  const applySearchAndSort = <
    T extends { title: string; price: string | number },
  >(
    list: T[],
  ): T[] => {
    let result = list;
    if (query.trim()) {
      const q = query.toLowerCase();
      result = result.filter((item) => item.title.toLowerCase().includes(q));
    }
    if (sort === "price-asc")
      result = [...result].sort((a, b) => Number(a.price) - Number(b.price));
    if (sort === "price-desc")
      result = [...result].sort((a, b) => Number(b.price) - Number(a.price));
    return result;
  };

  const filteredFormations = useMemo(
    () => applySearchAndSort(courses),
    [courses, query, sort],
  );

  const filteredAnimations = useMemo(
    () => applySearchAndSort(animations),
    [animations, query, sort],
  );

  const showFormations =
    activeFilter === "all" || activeFilter === "formations";
  const showAnimations =
    activeFilter === "all" || activeFilter === "animations";
  const isEmpty =
    !loading &&
    !error &&
    (showFormations ? filteredFormations.length === 0 : true) &&
    (showAnimations ? filteredAnimations.length === 0 : true);

  return (
    <div>
      <HeroSection
        eyebrow="Boutique"
        title="Notre boutique"
        description="Formations certifiantes et animations sur-mesure pour développer vos compétences et faire grandir vos équipes."
        image={heroImg}
        imageAlt="Illustration de la boutique LearningPro"
        borderBottom
        compact
      />

      <section className={styles.filtersBar}>
        <div className={styles.filtersInner}>
          <div className={styles.pills}>
            {filters.map((f) => (
              <button
                key={f.id}
                onClick={() => setActiveFilter(f.id)}
                className={`${styles.pill} ${activeFilter === f.id ? styles.pillActive : ""}`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className={styles.controls}>
            <SearchBar
              onChange={setQuery}
              placeholder="Rechercher…"
              ariaLabel="Rechercher dans la boutique"
            />
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className={styles.sortSelect}
              aria-label="Trier"
            >
              <option value="default">Tri</option>
              <option value="price-asc">Prix croissant</option>
              <option value="price-desc">Prix décroissant</option>
            </select>
          </div>
        </div>
      </section>

      <section className={styles.gridSection}>
        <div className={styles.container}>
          {(loading || animationsLoading) && (
            <LoadingScreen text="Chargement…" />
          )}
          {error && (
            <p className={styles.errorMsg}>
              Erreur lors du chargement : {error.message}
            </p>
          )}
          {animationsError && (
            <p className={styles.errorMsg}>
              Erreur lors du chargement des animations :{" "}
              {animationsError.message}
            </p>
          )}

          {!loading && !animationsLoading && !error && !animationsError && (
            <>
              {isEmpty && <p className={styles.emptyMsg}>Aucun résultat.</p>}

              {showFormations && filteredFormations.length > 0 && (
                <>
                  {activeFilter === "all" && (
                    <h2 className={styles.categoryTitle}>Formations</h2>
                  )}
                  <div className={styles.grid}>
                    {filteredFormations.map((course) => (
                      <Card
                        key={course.moodleCourseId}
                        title={course.title}
                        price={`${course.price} €`}
                        duration={`${course.duration} heures`}
                        targetAudience={course.targetAudience}
                        badge="Formation"
                        onNavigate={() =>
                          navigate(`/formations/${course.moodleCourseId}`)
                        }
                      />
                    ))}
                  </div>
                </>
              )}

              {showAnimations && isAdmin && (
                <AdminAnimationsPanel
                  animations={animations}
                  onRefetch={refetch}
                />
              )}

              {showAnimations && filteredAnimations.length > 0 && (
                <>
                  {activeFilter === "all" && (
                    <h2 className={styles.categoryTitle}>Animations</h2>
                  )}
                  <div className={styles.grid}>
                    {filteredAnimations.map((animation) => (
                      <Card
                        key={animation.id}
                        title={animation.title}
                        price={`${animation.price} €`}
                        duration={animation.duration}
                        targetAudience={animation.targetAudience}
                        badge="Animation"
                        onNavigate={() => navigate(`/boutique/animations/${animation.id}`)}
                      />
                    ))}
                  </div>
                </>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  );
};

export default BoutiquePage;
