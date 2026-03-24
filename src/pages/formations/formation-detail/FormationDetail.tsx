"use client";

import { useState, useMemo } from "react";
import { useParams } from "react-router-dom";
import { useCourses } from "../../../hooks/useCourses";
import type { Course } from "../../../types/course";
import styles from "./FormationDetail.module.css";

// ─── Types ────────────────────────────────────────────────────────────────────

// Sections mapping for a Course
type Section = { key: string; label: string; field: keyof Course };

const SECTIONS: Section[] = [
  { key: "objectives", label: "🎯 Objectifs", field: "objectives" },
  { key: "audience", label: "👥 Public visé", field: "targetAudience" },
  { key: "prerequisites", label: "📋 Prérequis", field: "prerequisites" },
  { key: "method", label: "📚 Méthode pédagogique", field: "teachingMethod" },
  { key: "team", label: "🧑‍🏫 Équipe pédagogique", field: "teachingTeam" },
  {
    key: "accessibility",
    label: "♿ Accessibilité",
    field: "accessibilityInfo",
  },
  { key: "evaluation", label: "📝 Évaluation", field: "evaluationMethod" },
  {
    key: "certificate",
    label: "🏅 Certification",
    field: "certificateDelivered",
  },
];

// ─── SVG Components ───────────────────────────────────────────────────────────

// Mascot removed per request

// ─── Sub-components ───────────────────────────────────────────────────────────

function TargetAudienceTabs({ course }: { course?: Course }) {
  const [activeTab, setActiveTab] = useState<string>(SECTIONS[0].key);

  const activeSection =
    SECTIONS.find((s) => s.key === activeTab) ?? SECTIONS[0];

  return (
    <section className={styles.section}>
      <div className={styles.tabsWrapper}>
        <div className={styles.tabsList}>
          {SECTIONS.map((s) => (
            <button
              key={s.key}
              type="button"
              onClick={() => setActiveTab(s.key)}
              className={`${styles.tabButton} ${activeTab === s.key ? styles.tabButtonActive : ""}`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.tabContent}>
        <div className={`${styles.tabText} ${styles.orderSecond}`}>
          <h3 className={styles.tabContentTitle}>{activeSection.label}</h3>
          <p className={styles.tabContentDesc}>
            {course
              ? ((course[activeSection.field] as string | null) ??
                "Information disponible après inscription.")
              : "Chargement..."}
          </p>
        </div>
      </div>
    </section>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function Home() {
  const { id } = useParams();
  const { courses } = useCourses();

  const course = useMemo(() => {
    if (!id) return undefined;
    const parsed = Number(id);
    return courses.find((c: Course) => c.moodleCourseId === parsed);
  }, [id, courses]);

  return (
    <main className={styles.main}>
      {/* Hero showing selected formation title */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <h1 className={styles.heroTitle}>{course?.title ?? "Formation"}</h1>
          <p className={styles.heroSub}>
            Simple, flexible et 100% Français, Teachizy est un outil LMS
            contenant tout ce qu'il faut pour la digitalisation de vos
            formations.
          </p>
        </div>
      </section>

      {/* Target Audience Tabs (images removed) */}
      <TargetAudienceTabs course={course} />
    </main>
  );
}
