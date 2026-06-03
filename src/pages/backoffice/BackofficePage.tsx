import { useAnimations } from "../../hooks/useAnimations";
import AdminAnimationsPanel from "../../components/boutique/AdminAnimationsPanel/AdminAnimationsPanel";
import styles from "./BackofficePage.module.css";

const BackofficePage = () => {
  const { animations, refetch } = useAnimations();

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <header className={styles.header}>
          <p className={styles.eyebrow}>Administration</p>
          <h1 className={styles.title}>Backoffice</h1>
        </header>

        <AdminAnimationsPanel animations={animations} onRefetch={refetch} />
      </div>
    </div>
  );
};

export default BackofficePage;
