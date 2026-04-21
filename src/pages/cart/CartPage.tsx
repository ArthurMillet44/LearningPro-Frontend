import type { FC } from "react";
import { useCart } from "../../hooks/useCart";
import PageHeader from "../../components/common/PageHeader/PageHeader";
import LoadingScreen from "../../components/common/LoadingScreen/LoadingScreen";
import Button from "../../components/common/Button/Button";
import CartShoppingIcon from "../../assets/icons/CartShopping/CartShoppingIcon";
import styles from "./CartPage.module.css";

const formatPrice = (v: number | string) =>
  Number(v).toLocaleString("fr-FR", { style: "currency", currency: "EUR" });

function EmptyCart() {
  return (
    <div className={styles.emptyState}>
      <div className={styles.emptyIcon} aria-hidden="true">
        <CartShoppingIcon width={56} height={56} />
      </div>
      <h2>Votre panier est vide</h2>
      <Button
        variant="primary"
        size="large"
        type="button"
        onClick={() => (window.location.href = "/formations")}
      >
        Voir les formations
      </Button>
    </div>
  );
}

const CartPage: FC = () => {
  const { items, loading, error, total, removeItem, emptyCart } = useCart();

  return (
    <>
      <PageHeader
        title="Mon panier"
        subtitle={`${items.length} formation${items.length > 1 ? "s" : ""}`}
      />

      <main className={styles.container}>
        {loading ? (
          <LoadingScreen text="Chargement du panier..." />
        ) : error ? (
          <p className={styles.errorMsg}>Erreur : {error}</p>
        ) : items.length === 0 ? (
          <EmptyCart />
        ) : (
          <div className={styles.layout}>
            {/* Liste des formations */}
            <section className={styles.itemsList}>
              {items.map((it) => (
                <div key={it.id} className={styles.item}>
                  <div className={styles.itemInfo}>
                    <span className={styles.itemTitle}>{it.title}</span>
                    <span className={styles.itemPrice}>
                      {formatPrice(it.price)}
                    </span>
                  </div>
                  <Button
                    variant="outline"
                    size="small"
                    onClick={() => removeItem(it.id)}
                  >
                    Supprimer
                  </Button>
                </div>
              ))}
            </section>

            {/* Récapitulatif */}
            <aside className={styles.summary}>
              <h2 className={styles.summaryTitle}>Récapitulatif</h2>

              <div className={styles.summaryLines}>
                {items.map((it) => (
                  <div key={it.id} className={styles.summaryLine}>
                    <span className={styles.summaryLabel}>{it.title}</span>
                    <span className={styles.summaryPrice}>
                      {formatPrice(it.price)}
                    </span>
                  </div>
                ))}
              </div>

              <div className={styles.summaryDivider} />

              <div className={styles.totalRow}>
                <span className={styles.totalLabel}>Total</span>
                <span className={styles.totalAmount}>{formatPrice(total)}</span>
              </div>

              <div className={styles.summaryActions}>
                <Button variant="primary" size="large" fullWidth>
                  Passer à la commande
                </Button>
                <Button
                  variant="outline"
                  size="large"
                  fullWidth
                  type="button"
                  onClick={() => emptyCart()}
                >
                  Vider le panier
                </Button>
              </div>
            </aside>
          </div>
        )}
      </main>
    </>
  );
};

export default CartPage;
