/**
 * Composant Carousel 2D avec effet de profondeur (scale + opacité)
 * Texte parfaitement net, pas de transforms 3D
 */

import { useState, useCallback } from "react";
import type { FC, ReactNode } from "react";
import styles from "./Carousel.module.css";

interface CarouselProps {
  /** Éléments à afficher dans le carousel */
  items: ReactNode[];
  /** Classe CSS personnalisée */
  className?: string;
}

/** Nombre max de cartes visibles de chaque côté du centre (1 = 3 cartes au total) */
const VISIBLE_SIDE = 1;

/**
 * Composant Carousel 2D
 * Affiche les éléments en rangée horizontale avec effet de profondeur
 * (scale + opacité) sur les cartes latérales — aucun transform 3D.
 */
const Carousel: FC<CarouselProps> = ({ items, className }) => {
  const count = items.length;
  const [currentIndex, setCurrentIndex] = useState(0);

  if (count === 0) return null;

  const handlePrevious = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + count) % count);
  }, [count]);

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % count);
  }, [count]);

  return (
    <div className={`${styles.wrapper} ${className || ""}`}>
      {/* Bouton précédent */}
      <button
        className={`${styles.controlButton} ${styles.controlPrev}`}
        onClick={handlePrevious}
        aria-label="Formation précédente"
        title="Formation précédente"
      >
        ‹
      </button>

      {/* Carousel 2D */}
      <div className={styles.inner}>
        {items.map((item, index) => {
          // Calcul de la distance par rapport à la carte centrale
          let diff = index - currentIndex;
          // Wrap circulaire
          if (diff > count / 2) diff -= count;
          if (diff < -count / 2) diff += count;

          const absD = Math.abs(diff);
          const isVisible = absD <= VISIBLE_SIDE;

          // Calcul du style selon la position
          const translateX = diff * 240; // px entre centres
          const scale = absD === 0 ? 1 : absD === 1 ? 0.82 : 0.68;
          const opacity = absD === 0 ? 1 : absD === 1 ? 0.65 : 0.35;
          const zIndex = VISIBLE_SIDE + 1 - absD;

          return (
            <div
              key={index}
              className={styles.cardSlot}
              style={{
                transform: `translateX(${translateX}px) scale(${scale})`,
                opacity: isVisible ? opacity : 0,
                zIndex,
                pointerEvents: isVisible ? "auto" : "none",
                // Les cartes hors champ disparaissent instantanément (opacity 0s)
                // mais conservent la transition de position pour réapparaître au bon endroit
                transition: isVisible
                  ? undefined
                  : "transform 0.5s cubic-bezier(0.4, 0, 0.2, 1), opacity 0s",
              }}
            >
              <div className={styles.cardContent}>{item}</div>
            </div>
          );
        })}
      </div>

      {/* Bouton suivant */}
      <button
        className={`${styles.controlButton} ${styles.controlNext}`}
        onClick={handleNext}
        aria-label="Formation suivante"
        title="Formation suivante"
      >
        ›
      </button>
    </div>
  );
};

export default Carousel;
