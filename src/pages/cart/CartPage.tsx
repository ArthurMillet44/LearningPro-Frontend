import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../../hooks/useCart";
import PageHeader from "../../components/common/PageHeader/PageHeader";
import LoadingScreen from "../../components/common/LoadingScreen/LoadingScreen";
import type { CartItemWithCourse } from "../../types/cart";
import styles from "./CartPage.module.css";

function formatPrice(price: number): string {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
  }).format(price);
}

function formatDate(iso: string): string {
  return new Intl.DateTimeFormat("fr-FR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(new Date(iso));
}

interface CartItemRowProps {
  item: CartItemWithCourse;
  onRemove: (id: number) => void;
  removing: boolean;
}

function CartItemRow({ item, onRemove, removing }: CartItemRowProps) {
  return (
    <div className={`${styles.itemCard} ${removing ? styles.removing : ""}`}>
      <div className={styles.itemInfo}>
        <span className={styles.itemBadge}>Formation</span>
        <h3 className={styles.itemTitle}>{item.title}</h3>
        <p className={styles.itemDate}>Ajouté le {formatDate(item.addedAt)}</p>
      </div>
      <div className={styles.itemActions}>
        <span className={styles.itemPrice}>{formatPrice(item.price)}</span>
        <button
          className={styles.removeBtn}
          onClick={() => onRemove(item.id)}
          aria-label={`Supprimer ${item.title}`}
          disabled={removing}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <polyline points="3 6 5 6 21 6" />
            <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
            <path d="M10 11v6M14 11v6" />
            <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
          </svg>
        </button>
      </div>
    </div>
  );
}

function EmptyCart() {
  return (
    <div className={styles.emptyState}>
      <div className={styles.emptyIcon} aria-hidden="true">
        <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="9" cy="21" r="1" />
          <circle cx="20" cy="21" r="1" />
          <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
        </svg>
      </div>
      <h2 className={styles.emptyTitle}>Votre panier est vide</h2>
      <p className={styles.emptyDesc}>
        Découvrez notre catalogue de formations et commencez votre parcours d'apprentissage.
      </p>
      <Link to="/formations" className={styles.emptyLink}>
        Voir les formations
      </Link>
    </div>
  );
}

export default function CartPage() {
  const { items, loading, error, total, removeItem, emptyCart } = useCart();
  const [removingId, setRemovingId] = useState<number | null>(null);
  const [clearing, setClearing] = useState(false);
  const [confirmClear, setConfirmClear] = useState(false);

  const handleRemove = async (id: number) => {
    setRemovingId(id);
    await removeItem(id);
    setRemovingId(null);
  };

  const handleClear = async () => {
    setClearing(true);
    await emptyCart();
    setClearing(false);
    setConfirmClear(false);
  };

  return (
    <main className={styles.main}>
      <PageHeader title="Mon panier" subtitle={items.length > 0 ? `${items.length} formation${items.length > 1 ? "s" : ""}` : undefined} />

      {loading ? (
        <div className={styles.loadingWrapper}>
          <LoadingScreen text="Chargement du panier..." />
        </div>
      ) : error ? (
        <div className={styles.errorWrapper}>
          <p className={styles.errorMsg}>{error}</p>
        </div>
      ) : items.length === 0 ? (
        <EmptyCart />
      ) : (
        <div className={styles.layout}>
          {/* Liste des items */}
          <section className={styles.itemsSection}>
            <div className={styles.itemsHeader}>
              <h2 className={styles.sectionTitle}>Formations sélectionnées</h2>
              {!confirmClear ? (
                <button
                  className={styles.clearBtn}
                  onClick={() => setConfirmClear(true)}
                >
                  Vider le panier
                </button>
              ) : (
                <div className={styles.confirmClear}>
                  <span className={styles.confirmText}>Confirmer ?</span>
                  <button
                    className={styles.confirmYes}
                    onClick={handleClear}
                    disabled={clearing}
                  >
                    {clearing ? "Suppression…" : "Oui, vider"}
                  </button>
                  <button
                    className={styles.confirmNo}
                    onClick={() => setConfirmClear(false)}
                  >
                    Annuler
                  </button>
                </div>
              )}
            </div>

            <div className={styles.itemsList}>
              {items.map((item) => (
                <CartItemRow
                  key={item.id}
                  item={item}
                  onRemove={handleRemove}
                  removing={removingId === item.id}
                />
              ))}
            </div>
          </section>

          {/* Récapitulatif */}
          <aside className={styles.summary}>
            <div className={styles.summaryCard}>
              <h2 className={styles.summaryTitle}>Récapitulatif</h2>

              <ul className={styles.summaryLines}>
                {items.map((item) => (
                  <li key={item.id} className={styles.summaryLine}>
                    <span className={styles.summaryLineName}>{item.title}</span>
                    <span className={styles.summaryLinePrice}>{formatPrice(item.price)}</span>
                  </li>
                ))}
              </ul>

              <div className={styles.summaryDivider} />

              <div className={styles.summaryTotal}>
                <span>Total</span>
                <span className={styles.summaryTotalAmount}>{formatPrice(total)}</span>
              </div>

              <button className={styles.checkoutBtn}>
                Procéder au paiement
              </button>

              <Link to="/formations" className={styles.continueLink}>
                ← Continuer mes achats
              </Link>
            </div>
          </aside>
        </div>
      )}
    </main>
  );
}
