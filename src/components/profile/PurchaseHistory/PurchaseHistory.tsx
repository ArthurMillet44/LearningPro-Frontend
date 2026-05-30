import type { Transaction } from "../../../types/profile";
import styles from "./PurchaseHistory.module.css";

interface Props {
  transactions: Transaction[];
  loading: boolean;
  error: string | null;
}

const formatDate = (iso: string): string =>
  new Date(iso).toLocaleDateString("fr-FR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

const PurchaseHistory = ({ transactions, loading, error }: Props) => {
  if (loading) return <p className={styles.state}>Chargement...</p>;

  if (error) return <p className={styles.stateError}>{error}</p>;

  if (transactions.length === 0) {
    return <p className={styles.state}>Vous n'avez pas encore effectué d'achat.</p>;
  }

  return (
    <ul className={styles.list}>
      {transactions.map((tx, index) => (
        <li key={index} className={styles.item}>
          <span className={styles.courseTitle}>{tx.courseTitle}</span>
          <span className={styles.date}>{formatDate(tx.createdAt)}</span>
          <span className={styles.price}>{Number(tx.price).toFixed(2)} €</span>
        </li>
      ))}
    </ul>
  );
};

export default PurchaseHistory;
