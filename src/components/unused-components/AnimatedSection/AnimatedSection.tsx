import { useEffect, useRef, type FC, type ReactNode } from "react";
import styles from "./AnimatedSection.module.css";

interface AnimatedSectionProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export const AnimatedSection: FC<AnimatedSectionProps> = ({
  children,
  className = "",
  delay = 0,
}) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;

    if (!node) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(styles.animate);
          }
        });
      },
      { threshold: 0.1 },
    );

    observer.observe(node);
    if (delay > 0) {
      node.style.animationDelay = `${delay}s`;
    }

    return () => {
      observer.unobserve(node);
    };
  }, [delay]);

  return (
    <div ref={ref} className={`${styles.scrollAnimate} ${className}`}>
      {children}
    </div>
  );
};
