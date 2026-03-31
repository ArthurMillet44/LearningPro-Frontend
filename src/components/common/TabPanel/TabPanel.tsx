/**
 * Composant TabPanel avec onglets génériques avec contenu dynamique
 * Gère l'état de l'onglet actif et affiche le contenu correspondant
 */
import { useState } from "react";
import type { FC, ReactNode } from "react";
import Button from "../Button/Button";
import styles from "./TabPanel.module.css";

export interface Tab {
  /** Libellé affiché sur le bouton d'onglet */
  label: string;
  /** Contenu affiché quand l'onglet est actif */
  content: ReactNode;
}

interface TabPanelProps {
  /** Liste des onglets à afficher */
  tabs: Tab[];
  /** Classe CSS personnalisée optionnelle */
  className?: string;
}

/**
 * Panneau à onglets générique
 * @example
 * <TabPanel tabs={[
 *   { label: "Objectifs", content: <p>...</p> },
 *   { label: "Prérequis", content: <p>...</p> },
 * ]} />
 */
const TabPanel: FC<TabPanelProps> = ({ tabs, className }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeTab = tabs[activeIndex] ?? tabs[0];

  return (
    <div className={`${styles.wrapper} ${className ?? ""}`}>
      <div className={styles.tabsWrapper}>
        <div className={styles.tabsList}>
          {tabs.map((tab, i) => (
            <Button
              key={tab.label}
              type="button"
              onClick={() => setActiveIndex(i)}
              className={`${styles.tabButton} ${activeIndex === i ? styles.tabButtonActive : ""}`}
            >
              {tab.label}
            </Button>
          ))}
        </div>
      </div>

      <div className={styles.tabContent}>
        <div className={styles.tabText}>
          <h3 className={styles.tabContentTitle}>{activeTab.label}</h3>
          {activeTab.content}
        </div>
      </div>
    </div>
  );
};

export default TabPanel;
