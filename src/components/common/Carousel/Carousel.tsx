/**
 * Composant Carousel 2D avec effet de profondeur (scale + opacité)
 * Texte parfaitement net, pas de transforms 3D
 */

import { useState, useCallback } from "react";
import type { FC, ReactNode } from "react";
import styles from "./Carousel.module.css";
import SearchBar from "../SearchBar/SearchBar";

interface ItemWithTitle {
  title: string;
  content: ReactNode;
}

interface CarouselProps {
  /** Éléments à afficher dans le carousel. */
  items: Array<ReactNode | ItemWithTitle>;
  className?: string;
}

/** Nombre max de cartes visibles de chaque côté du centre (1 = 3 cartes au total) */
const VISIBLE_SIDE = 1;

/**
 * Composant Carousel 2D
 */
const Carousel: FC<CarouselProps> = ({ items, className }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearchChange = useCallback((v: string) => {
    setSearchQuery(v);
    setCurrentIndex(0);
  }, []);

  const normalized: ItemWithTitle[] = items.map((it) => {
    const maybe = it as ItemWithTitle;
    if (
      maybe &&
      typeof maybe === "object" &&
      typeof maybe.title === "string" &&
      maybe.content !== undefined
    ) {
      return { title: maybe.title, content: maybe.content };
    }

    return { title: "", content: it as ReactNode };
  });

  const filteredItems = searchQuery
    ? normalized.filter((item) =>
        item.title.toLowerCase().includes(searchQuery.toLowerCase()),
      )
    : normalized;

  const count = filteredItems.length;

  const handlePrevious = useCallback(() => {
    if (count === 0) return;
    setCurrentIndex((prev) => (prev - 1 + count) % count);
  }, [count]);

  const handleNext = useCallback(() => {
    if (count === 0) return;
    setCurrentIndex((prev) => (prev + 1) % count);
  }, [count]);

  if (count === 0)
    return (
      <div className={`${styles.wrapper} ${className || ""}`}>
        <SearchBar
          value={searchQuery}
          onChange={(v) => {
            setSearchQuery(v);
            setCurrentIndex(0);
          }}
          placeholder="Rechercher une formation"
          debounceMs={250}
          className={styles.searchBar}
        />
        <p className={styles.noResults}>Aucun résultat trouvé.</p>
      </div>
    );

  return (
    <div className={`${styles.wrapper} ${className || ""}`}>
      <SearchBar
        value={searchQuery}
        onChange={handleSearchChange}
        placeholder="Rechercher une formation"
        debounceMs={250}
        className={styles.searchBar}
      />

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
        {filteredItems.map((item, index) => {
          const center = ((currentIndex % count) + count) % count;
          let diff = index - center;
          if (diff > count / 2) diff -= count;
          if (diff < -count / 2) diff += count;

          const absD = Math.abs(diff);
          const isVisible = absD <= VISIBLE_SIDE;

          // Calcul du style selon la position
          const translateX = diff * 240;
          const scale = absD === 0 ? 1 : absD === 1 ? 0.82 : 0.68;
          const opacity = absD === 0 ? 1 : absD === 1 ? 0.65 : 0.35;
          const zIndex = VISIBLE_SIDE + 1 - absD;

          return (
            <div
              key={index}
              className={styles.cardSlot}
              aria-hidden={!isVisible}
              data-visible={isVisible}
              style={{
                transform: `translateX(${translateX}px) scale(${scale})`,
                opacity: isVisible ? opacity : 0,
                zIndex,
                pointerEvents: isVisible ? "auto" : "none",
                display: isVisible ? undefined : "none",
                transition: isVisible
                  ? undefined
                  : "transform 0.5s cubic-bezier(0.4, 0, 0.2, 1), opacity 0s",
              }}
            >
              <div className={styles.cardContent}>{item.content}</div>
            </div>
          );
        })}
      </div>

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
