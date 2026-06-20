import { useEffect, useState } from "react";
import type { Animation } from "../../../types/animation";
import Button from "../../common/Button/Button";
import InputField from "../../common/InputField/InputField";
import styles from "./AnimationFormModal.module.css";

type AnimationPayload = Omit<Animation, "id">;

interface Props {
  isOpen: boolean;
  initial?: Animation | null;
  saving: boolean;
  onClose: () => void;
  onSubmit: (data: AnimationPayload) => void;
}

const EMPTY: AnimationPayload = {
  title: "",
  price: 0,
  duration: "",
  targetAudience: "",
  programme: "",
  teachingMethod: "",
  modality: "",
  cpfEligible: false,
  maxParticipants: "",
  sessions: "",
  reference: "",
};

const fromAnimation = (a: Animation): AnimationPayload => ({
  title: a.title,
  price: a.price,
  duration: a.duration ?? "",
  targetAudience: a.targetAudience ?? "",
  programme: a.programme ?? "",
  teachingMethod: a.teachingMethod ?? "",
  modality: a.modality ?? "",
  cpfEligible: a.cpfEligible,
  maxParticipants: a.maxParticipants ?? "",
  sessions: a.sessions ?? "",
  reference: a.reference ?? "",
});

const AnimationFormModal = ({ isOpen, initial, saving, onClose, onSubmit }: Props) => {
  const [form, setForm] = useState<AnimationPayload>(EMPTY);

  useEffect(() => {
    if (!isOpen) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setForm(initial ? fromAnimation(initial) : EMPTY);
  }, [isOpen, initial]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target as HTMLInputElement;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <div className={styles.overlay} role="dialog" aria-modal="true">
      <div className={styles.modal}>
        <div className={styles.header}>
          <h2 className={styles.title}>{initial ? "Modifier l'animation" : "Ajouter une animation"}</h2>
          <button className={styles.closeBtn} onClick={onClose} aria-label="Fermer">✕</button>
        </div>

        <form onSubmit={handleSubmit} className={styles.form} noValidate>
          <div className={styles.row2}>
            <InputField id="title" name="title" type="text" label="Titre" value={form.title} onChange={handleChange} required />
            <InputField id="price" name="price" type="number" label="Prix (€)" value={String(form.price)} onChange={handleChange} required />
          </div>

          <div className={styles.row2}>
            <InputField id="duration" name="duration" type="text" label="Durée" value={form.duration ?? ""} onChange={handleChange} placeholder="Ex : 1 jour" />
            <InputField id="modality" name="modality" type="text" label="Modalité" value={form.modality ?? ""} onChange={handleChange} placeholder="Ex : Présentiel" />
          </div>

          <div className={styles.row2}>
            <InputField id="maxParticipants" name="maxParticipants" type="text" label="Effectif max" value={form.maxParticipants ?? ""} onChange={handleChange} placeholder="Ex : Jusqu'à 12" />
            <InputField id="sessions" name="sessions" type="text" label="Sessions" value={form.sessions ?? ""} onChange={handleChange} placeholder="Ex : Sur demande" />
          </div>

          <div className={styles.row2}>
            <InputField id="reference" name="reference" type="text" label="Référence" value={form.reference ?? ""} onChange={handleChange} placeholder="Ex : A-001" />
            <label className={styles.checkboxLabel}>
              <input type="checkbox" name="cpfEligible" checked={form.cpfEligible} onChange={handleChange} className={styles.checkbox} />
              Éligible CPF
            </label>
          </div>

          <InputField id="targetAudience" name="targetAudience" type="text" label="Public cible" value={form.targetAudience ?? ""} onChange={handleChange} />

          <div className={styles.field}>
            <label className={styles.label} htmlFor="programme">Programme (une ligne par bullet)</label>
            <textarea id="programme" name="programme" value={form.programme ?? ""} onChange={handleChange} className={styles.textarea} rows={4} placeholder={"Jusqu'à 12 participants\nSur site ou distanciel\nCertificat fourni"} />
          </div>

          <div className={styles.field}>
            <label className={styles.label} htmlFor="teachingMethod">Méthode pédagogique</label>
            <textarea id="teachingMethod" name="teachingMethod" value={form.teachingMethod ?? ""} onChange={handleChange} className={styles.textarea} rows={3} />
          </div>

          <div className={styles.footer}>
            <Button variant="ghost" size="md" type="button" onClick={onClose}>Annuler</Button>
            <Button variant="primary" size="md" type="submit" isLoading={saving}>
              {initial ? "Enregistrer" : "Ajouter"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AnimationFormModal;
