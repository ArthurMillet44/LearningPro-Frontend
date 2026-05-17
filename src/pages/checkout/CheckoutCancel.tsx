import type { FC } from "react";
import { useNavigate } from "react-router-dom";
import PageHeader from "../../components/common/PageHeader/PageHeader";
import Button from "../../components/common/Button/Button";
import styles from "./CheckoutPages.module.css";

export const CheckoutCancel: FC = () => {
  const navigate = useNavigate();

  return (
    <>
      <PageHeader title="Paiement annulé" subtitle="La commande a été interrompue" />
      <main className={styles.container}>
        <div className={styles.card}>
          <div className={styles.errorContainer}>
            <div className={styles.iconError}>✗</div>
            <h2>Commande Annulée</h2>
            <p className={styles.description}>
              Vous avez annulé la procédure de paiement. Votre panier a été conservé si vous souhaitez réessayer plus tard.
            </p>
            <div className={styles.actions}>
              <Button variant="primary" size="large" onClick={() => navigate("/cart")}>
                Retourner au panier
              </Button>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};
