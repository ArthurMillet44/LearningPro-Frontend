import type { FC } from "react";
import { useMemo } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useCourses } from "../../../hooks/useCourses";
import LoadingScreen from "../../../components/common/LoadingScreen/LoadingScreen";
import PageHeader from "../../../components/common/PageHeader/PageHeader";
import ContentSection from "../../../components/common/ContentSection/ContentSection";
import Article from "../../../components/common/Article/Article";
import Paragraph from "../../../components/common/Paragraph/Paragraph";
import Button from "../../../components/common/Button/Button";
import InfoBox from "../../../components/common/InfoBox/InfoBox";
import styles from "./FormationDetail.module.css";

const FormationDetail: FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { courses, loading } = useCourses();

  const course = useMemo(() => {
    if (!id) return undefined;
    const parsed = Number(id);
    return courses.find((c) => c.moodleCourseId === parsed);
  }, [id, courses]);

  if (loading) {
    return <LoadingScreen text={"Chargement de la formation..."} />;
  }

  if (!course) {
    return (
      <div>
        <PageHeader title="Formation introuvable" />
        <ContentSection maxWidth="medium">
          <Article title="Erreur">
            <Paragraph>La formation demandée est introuvable.</Paragraph>
            <div style={{ marginTop: "1rem" }}>
              <Button variant="outline" onClick={() => navigate(-1)}>
                Retour
              </Button>
            </div>
          </Article>
        </ContentSection>
      </div>
    );
  }

  return (
    <div>
      <PageHeader title={course.title} />
      <ContentSection maxWidth="wide">
        <div className={styles.layout}>
          <div className={styles.main}>
            <Article title="Objectifs">
              <Paragraph>{course.objectives ?? "—"}</Paragraph>
            </Article>

            <Article title="Public visé">
              <Paragraph>{course.targetAudience ?? "—"}</Paragraph>
            </Article>

            <Article title="Prérequis">
              <Paragraph>{course.prerequisites ?? "—"}</Paragraph>
            </Article>

            <Article title="Méthode pédagogique">
              <Paragraph>{course.teachingMethod ?? "—"}</Paragraph>
            </Article>

            <Article title="Équipe pédagogique">
              <Paragraph>{course.teachingTeam ?? "—"}</Paragraph>
            </Article>

            <Article title="Accessibilité">
              <Paragraph>{course.accessibilityInfo ?? "—"}</Paragraph>
            </Article>

            <Article title="Évaluation">
              <Paragraph>{course.evaluationMethod ?? "—"}</Paragraph>
            </Article>

            <Article title="Certification">
              <Paragraph>{course.certificateDelivered ?? "—"}</Paragraph>
            </Article>
          </div>

          <aside className={styles.sidebar} aria-label="Informations">
            <InfoBox>
              <Paragraph>
                <strong>Informations :</strong>
              </Paragraph>
              <Paragraph>
                <strong>Durée :</strong> {course.duration ?? "—"}
              </Paragraph>
              <Paragraph>
                <strong>Prix :</strong> {course.price}
              </Paragraph>
              <Paragraph>
                <strong>Version :</strong> {course.courseVersion ?? "—"}
              </Paragraph>
            </InfoBox>
          </aside>
        </div>
      </ContentSection>
    </div>
  );
};

export default FormationDetail;
