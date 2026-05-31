import { useEffect, useState, type FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Lock, ShieldCheck } from "lucide-react";
import type { Course } from "../../types/course";
import { useAuth } from "../../hooks/use-auth";
import InputField from "../../components/common/InputField/InputField";
import Button from "../../components/common/Button/Button";
import { Alert } from "../../components/common/Alert/Alert";
import { createCheckoutSession } from "../../api/payment-api";
import styles from "./CheckoutPage.module.css";

const formatPrice = (amount: number) =>
  new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);

export default function CheckoutPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const course = (location.state as { course?: Course } | null)?.course;

  useEffect(() => {
    if (!course) navigate("/formations", { replace: true });
  }, [course, navigate]);

  if (!course) return null;

  const priceHT = parseFloat(course.price);
  const tva = priceHT * 0.2;
  const priceTTC = priceHT + tva;

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    // Arrondir le prix TTC à 2 décimales pour éviter les problèmes de virgule flottante
    const priceToSend = Math.round(priceTTC * 100) / 100;

    const result = await createCheckoutSession({
      courses: [
        {
          moodleCourseId: course.moodleCourseId,
          price: priceToSend,
        },
      ],
    });

    if (result.success && result.url) {
      // Redirection de l'utilisateur vers Stripe Checkout
      window.location.href = result.url;
    } else {
      setError(result.message || "Une erreur est survenue lors de l'initialisation du paiement. Veuillez réessayer.");
      setLoading(false);
    }
  };

  return (
    <div className={styles.page}>
      {/* Top bar */}
      <div className={styles.topBar}>
        <div className={styles.topBarContainer}>
          <div className={styles.securityBadge}>
            <Lock size={14} />
            Paiement sécurisé — connexion chiffrée
          </div>
          <Link to={`/formations/${course.moodleCourseId}`} className={styles.backLink}>
            ← Retour à la formation
          </Link>
        </div>
      </div>

      <div className={styles.container}>
        <div className={styles.grid}>

          {/* ── Formulaire ── */}
          <form onSubmit={handleSubmit} className={styles.formCol}>

            {error && (
              <Alert
                type="error"
                message={error}
                onClose={() => setError(null)}
              />
            )}

            {/* Coordonnées */}
            <section className={styles.formSection}>
              <h2 className={styles.sectionTitle}>Coordonnées de facturation</h2>
              <div className={styles.formGrid}>
                <InputField
                  id="email" name="email" type="email" label="Email"
                  defaultValue={user?.email ?? ""}
                  placeholder="vous@exemple.com"
                  autoComplete="email"
                  wrapperClassName={styles.fullWidth}
                  disabled
                  readOnly
                />
                <InputField
                  id="firstName" name="firstName" label="Prénom"
                  defaultValue={user?.firstName ?? ""}
                  placeholder="Jean"
                  autoComplete="given-name"
                  maxLength={80}
                  disabled
                  readOnly
                />
                <InputField
                  id="lastName" name="lastName" label="Nom"
                  defaultValue={user?.lastName ?? ""}
                  placeholder="Dupont"
                  autoComplete="family-name"
                  maxLength={80}
                  disabled
                  readOnly
                />
              </div>
            </section>

            {/* Paiement */}
            <section className={styles.formSection}>
              <div className={styles.sectionHeader}>
                <h2 className={styles.sectionTitle}>Méthode de paiement</h2>
                <div className={styles.paymentMeta}>
                  <ShieldCheck size={16} className={styles.paymentMetaIcon} />
                  <span>Stripe</span>
                </div>
              </div>

              <div className={styles.stripeNotice}>
                <div className={styles.stripeLogoContainer}>
                  <span className={styles.stripeText}>stripe</span>
                </div>
                <p className={styles.stripeInfoText}>
                  Vous allez être redirigé vers la page de paiement sécurisée de <strong>Stripe</strong> pour finaliser votre achat de formation.
                </p>
                <ul className={styles.stripeFeatures}>
                  <li>🔒 Connexion chiffrée SSL de bout en bout</li>
                  <li>💳 Cartes bancaires (Visa, Mastercard, Carte Bancaire)</li>
                  <li>🛡️ Vos coordonnées bancaires ne sont jamais stockées sur nos serveurs</li>
                </ul>
              </div>
            </section>

            <div className={styles.submitArea}>
              <Button type="submit" variant="primary" size="lg" isLoading={loading} fullWidth>
                <Lock size={16} />
                Payer {formatPrice(priceTTC)}
              </Button>
            </div>
          </form>

          {/* ── Récap commande ── */}
          <aside className={styles.summaryCard}>
            <h2 className={styles.summaryTitle}>Votre commande</h2>

            <div className={styles.summaryItem}>
              <div className={styles.initialeBox}>
                {course.title.charAt(0).toUpperCase()}
              </div>
              <div className={styles.summaryItemInfo}>
                <p className={styles.summaryItemTitle}>{course.title}</p>
                {course.duration && (
                  <p className={styles.summaryItemSub}>{course.duration} heures</p>
                )}
              </div>
              <p className={styles.summaryItemPrice}>{formatPrice(priceHT)}</p>
            </div>

            <div className={styles.summaryDivider} />

            <dl className={styles.summaryRows}>
              <div className={styles.summaryRow}>
                <dt>Sous-total HT</dt>
                <dd>{formatPrice(priceHT)}</dd>
              </div>
              <div className={styles.summaryRow}>
                <dt>TVA 20 %</dt>
                <dd>{formatPrice(tva)}</dd>
              </div>
              <div className={`${styles.summaryRow} ${styles.summaryTotal}`}>
                <dt>Total TTC</dt>
                <dd>{formatPrice(priceTTC)}</dd>
              </div>
            </dl>
          </aside>
        </div>
      </div>
    </div>
  );
}

