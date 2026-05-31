import { useEffect } from "react";
import { X, BookOpen, AlertTriangle, Mail } from "lucide-react";
import Button from "../Button/Button";
import styles from "./MoodleInstructionsModal.module.css";

interface MoodleInstructionsModalProps {
  isOpen: boolean;
  onClose: () => void;
  moodleUrl: string;
}

const STEPS_BEFORE_WARNING = [
  { key: "moodle-link" },
  { key: "login", text: 'Cliquez sur "Log In"' },
  { key: "sso", text: 'Cliquez sur "Se connecter avec LearningPro", vous serez redirigé vers le site LearningPro' },
  { key: "account", text: "Connectez-vous avec votre compte LearningPro" },
];

const STEPS_AFTER_WARNING = [
  'Une fois connecté, retournez sur Moodle et cliquez à nouveau sur "Se connecter avec LearningPro"',
  'Un message vous indique de vérifier votre adresse e-mail, cliquez sur "Continue"',
  "Vous recevrez un e-mail pour valider votre compte Moodle. Suivez le lien dans cet e-mail.",
  "Retournez sur Moodle, vous avez désormais accès à la formation achetée.",
];

export default function MoodleInstructionsModal({
  isOpen,
  onClose,
  moodleUrl,
}: MoodleInstructionsModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className={styles.overlay}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Instructions d'accès à Moodle"
    >
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <div className={styles.headerIcon}>
            <BookOpen size={20} />
          </div>
          <div className={styles.headerText}>
            <h2 className={styles.title}>Accéder à votre formation après achat</h2>
            <p className={styles.subtitle}>
              Votre accès a été activé sur Moodle. Suivez les étapes ci-dessous pour vous connecter.
            </p>
          </div>
          <button className={styles.closeButton} onClick={onClose} aria-label="Fermer">
            <X size={18} />
          </button>
        </div>

        <div className={styles.body}>
          <h3 className={styles.sectionTitle}>Étapes de connexion</h3>
          <ol className={styles.stepsList}>
            {STEPS_BEFORE_WARNING.map((step, i) => (
              <li key={step.key} className={styles.step}>
                <span className={styles.stepNumber}>{i + 1}</span>
                <span className={styles.stepText}>
                  {step.key === "moodle-link" ? (
                    <>
                      Rendez-vous sur la{" "}
                      <a
                        href={moodleUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.link}
                      >
                        plateforme Moodle
                      </a>
                    </>
                  ) : (
                    step.text
                  )}
                </span>
              </li>
            ))}
          </ol>

          <div className={styles.warning}>
            <AlertTriangle size={15} className={styles.warningIcon} />
            <p className={styles.warningText}>
              Si vous étiez déjà connecté sur LearningPro, déconnectez-vous d'abord puis
              reconnectez-vous. Sans cela, la redirection peut ne pas fonctionner correctement.
            </p>
          </div>

          <ol className={styles.stepsList} start={5}>
            {STEPS_AFTER_WARNING.map((text, i) => (
              <li key={i} className={styles.step}>
                <span className={styles.stepNumber}>{i + 5}</span>
                <span className={styles.stepText}>{text}</span>
              </li>
            ))}
          </ol>

          <div className={styles.support}>
            <Mail size={15} className={styles.supportIcon} />
            <div>
              <p className={styles.supportTitle}>En cas de problème</p>
              <p className={styles.supportText}>Contactez notre support</p>
            </div>
          </div>
        </div>

        <div className={styles.footer}>
          <Button variant="primary" onClick={onClose} fullWidth>
            J'ai compris
          </Button>
        </div>
      </div>
    </div>
  );
}
