import { useEffect, useState, type FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Lock, ShieldCheck } from "lucide-react";
import type { Course } from "../../types/course";
import { useAuth } from "../../hooks/use-auth";
import InputField from "../../components/common/InputField/InputField";
import Button from "../../components/common/Button/Button";
import styles from "./CheckoutPage.module.css";
import { createCheckoutSession } from "../../services/payment-service";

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

  const course = (location.state as { course?: Course } | null)?.course;

  useEffect(() => {
    if (!course) navigate("/formations", { replace: true });
  }, [course, navigate]);

  if (!course) return null;

  const priceHT = parseFloat(course.price);
  const tva = priceHT * 0.2;
  const priceTTC = priceHT + tva;

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    try {
      const url = await createCheckoutSession([
        {
          moodleCourseId: course.moodleCourseId,
          price: priceTTC,
        },
      ]);

      if (url) {
        window.location.href = url;
      } else {
        alert("Une erreur est survenue lors de l'initialisation du paiement Stripe.");
        setLoading(false);
      }
    } catch (err) {
      console.error(err);
      alert("Erreur lors de la redirection vers la plateforme de paiement.");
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

            {/* Coordonnées */}
            <section className={styles.formSection}>
              <h2 className={styles.sectionTitle}>Coordonnées</h2>
              <div className={styles.formGrid}>
                <InputField
                  id="email" name="email" type="email" label="Email"
                  defaultValue={user?.email ?? ""}
                  placeholder="vous@exemple.com"
                  autoComplete="email"
                  wrapperClassName={styles.fullWidth}
                  required
                />
                <InputField
                  id="firstName" name="firstName" label="Prénom"
                  defaultValue={user?.firstName ?? ""}
                  placeholder="Jean"
                  autoComplete="given-name"
                  maxLength={80}
                  required
                />
                <InputField
                  id="lastName" name="lastName" label="Nom"
                  defaultValue={user?.lastName ?? ""}
                  placeholder="Dupont"
                  autoComplete="family-name"
                  maxLength={80}
                  required
                />
                <InputField
                  id="company" name="company" label="Organisation"
                  placeholder="Nom de votre organisation"
                  maxLength={120}
                  wrapperClassName={styles.fullWidth}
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

              <div className={styles.formGrid}>
                <div className={`${styles.fullWidth}`}>
                  <InputField
                    id="cardNumber" name="cardNumber" label="Numéro de carte"
                    placeholder="1234123412341234"
                    inputMode="numeric" maxLength={16}
                    required
                  />
                </div>

                <InputField
                  id="expiry" name="expiry" label="Expiration (MM/AA)"
                  placeholder="12/28" maxLength={5}
                  required
                />
                <InputField
                  id="cvc" name="cvc" label="CVC"
                  placeholder="123" maxLength={4}
                  inputMode="numeric"
                  required
                />
                <InputField
                  id="cardName" name="cardName" label="Nom sur la carte"
                  placeholder="JEAN DUPONT"
                  wrapperClassName={styles.fullWidth}
                  required
                />
              </div>
            </section>

            <div className={styles.submitArea}>
              <Button type="submit" variant="primary" size="lg" fullWidth disabled={loading}>
                <Lock size={16} />
                {loading ? "Redirection..." : `Payer ${formatPrice(priceTTC)}`}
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
