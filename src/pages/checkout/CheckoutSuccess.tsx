import type { FC } from "react";
import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/use-auth";
import { useCart } from "../../hooks/useCart";
import PageHeader from "../../components/common/PageHeader/PageHeader";
import Button from "../../components/common/Button/Button";
import LoadingScreen from "../../components/common/LoadingScreen/LoadingScreen";
import { API_BASE_URL } from "../../config/api-config";
import styles from "./CheckoutPages.module.css";

export const CheckoutSuccess: FC = () => {
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get("session_id");
  const { user } = useAuth();
  const { emptyCart } = useCart();
  const navigate = useNavigate();

  const [status, setStatus] = useState<"loading" | "success" | "pending" | "error">("loading");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    // Vider le panier immédiatement à la réussite du paiement
    emptyCart();
  }, [emptyCart]);

  useEffect(() => {
    if (!user || !sessionId) {
      if (!sessionId) {
        setStatus("error");
        setErrorMessage("Identifiant de session manquant.");
      }
      return;
    }

    let intervalId: any;
    let attempts = 0;
    const maxAttempts = 5;

    const checkTransactionStatus = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/api/transactions/user/${user.id}`, {
          credentials: "include",
        });
        
        if (!response.ok) {
          throw new Error("Impossible de récupérer les transactions.");
        }

        const data = await response.json();
        const transactions = data.transactions || [];
        const currentTx = transactions.find((tx: any) => tx.paymentId === sessionId);

        if (currentTx) {
          if (currentTx.status === "succed") {
            setStatus("success");
            clearInterval(intervalId);
          } else if (currentTx.status === "payment_failed") {
            setStatus("error");
            setErrorMessage("Le paiement a été refusé.");
            clearInterval(intervalId);
          } else {
            // Still in_treatment
            attempts++;
            if (attempts >= maxAttempts) {
              setStatus("pending");
              clearInterval(intervalId);
            }
          }
        } else {
          attempts++;
          if (attempts >= maxAttempts) {
            setStatus("error");
            setErrorMessage("Transaction introuvable.");
            clearInterval(intervalId);
          }
        }
      } catch (err: any) {
        console.error(err);
        attempts++;
        if (attempts >= maxAttempts) {
          setStatus("error");
          setErrorMessage(err.message || "Erreur lors de la vérification de la transaction.");
          clearInterval(intervalId);
        }
      }
    };

    // Check immediately
    checkTransactionStatus();

    // Then poll every 2 seconds
    intervalId = setInterval(checkTransactionStatus, 2000);

    return () => clearInterval(intervalId);
  }, [user, sessionId]);

  return (
    <>
      <PageHeader title="Paiement validé" subtitle="Merci pour votre achat !" />
      <main className={styles.container}>
        <div className={styles.card}>
          {status === "loading" && (
            <div className={styles.loadingContainer}>
              <LoadingScreen text="Validation de votre paiement par Stripe..." />
            </div>
          )}

          {status === "success" && (
            <div className={styles.successContainer}>
              <div className={styles.iconSuccess}>✓</div>
              <h2>Paiement Validé avec Succès !</h2>
              <p className={styles.description}>
                Votre paiement a été confirmé par Stripe. Vos cours ont été activés et vous pouvez dès à présent y accéder sur Moodle.
              </p>
              <div className={styles.actions}>
                <Button variant="primary" size="large" onClick={() => navigate("/formations")}>
                  Voir mes formations
                </Button>
              </div>
            </div>
          )}

          {status === "pending" && (
            <div className={styles.pendingContainer}>
              <div className={styles.iconPending}>⏳</div>
              <h2>Paiement en cours de traitement</h2>
              <p className={styles.description}>
                Stripe traite actuellement votre paiement. Cela peut prendre quelques instants. Vous recevrez un e-mail dès que vos accès seront activés.
              </p>
              <div className={styles.actions}>
                <Button variant="primary" size="large" onClick={() => navigate("/formations")}>
                  Retour aux formations
                </Button>
              </div>
            </div>
          )}

          {status === "error" && (
            <div className={styles.errorContainer}>
              <div className={styles.iconError}>✗</div>
              <h2>Erreur de paiement</h2>
              <p className={styles.description}>
                {errorMessage || "Une erreur est survenue lors de la validation de votre paiement."}
              </p>
              <div className={styles.actions}>
                <Button variant="primary" size="large" onClick={() => navigate("/cart")}>
                  Retourner au panier
                </Button>
              </div>
            </div>
          )}
        </div>
      </main>
    </>
  );
};
