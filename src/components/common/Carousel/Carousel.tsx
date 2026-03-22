/**
 * Composant Carousel 3D rotatif réutilisable
 */

import { useState, useCallback } from 'react';
import type { FC, ReactNode } from 'react';
import styles from './Carousel.module.css';

interface CarouselProps {
  /** Éléments à afficher dans le carousel */
  items: ReactNode[];
  /** Classe CSS personnalisée */
  className?: string;
}

/**
 * Composant Carousel 3D
 * Affiche tous les éléments dans un carousel 3D rotatif avec contrôles manuels
 * S'adapte dynamiquement au nombre d'éléments
 */
const Carousel: FC<CarouselProps> = ({ items, className }) => {
  const itemCount = items.length;
  const [rotation, setRotation] = useState(0);

  if (itemCount === 0) {
    return null;
  }

  // Rotation vers la gauche (sens inverse des aiguilles)
  const handlePrevious = useCallback(() => {
    setRotation((prev) => prev - (360 / itemCount));
  }, [itemCount]);

  // Rotation vers la droite (sens des aiguilles)
  const handleNext = useCallback(() => {
    setRotation((prev) => prev + (360 / itemCount));
  }, [itemCount]);

  return (
    <div className={`${styles.wrapper} ${className || ''}`}>
      {/* Bouton précédent */}
      <button
        className={`${styles.controlButton} ${styles.controlPrev}`}
        onClick={handlePrevious}
        aria-label="Formation précédente"
        title="Formation précédente"
      >
        ‹
      </button>

      {/* Carousel 3D */}
      <div 
        className={styles.inner}
        style={{
          '--quantity': itemCount,
          '--rotation': `${rotation}deg`,
        } as React.CSSProperties}
      >
        {items.map((item, index) => (
          <div
            key={index}
            className={styles.cardWrapper}
            style={{
              '--index': index,
            } as React.CSSProperties}
          >
            <div className={styles.cardContent}>
              {item}
            </div>
          </div>
        ))}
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
