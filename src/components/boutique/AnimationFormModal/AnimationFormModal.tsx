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

const EMPTY: AnimationPayload = { title: "", price: "", duration: "", targetAudience: "" };

const AnimationFormModal = ({ isOpen, initial, saving, onClose, onSubmit }: Props) => {
  const [form, setForm] = useState<AnimationPayload>(EMPTY);

  useEffect(() => {
    if (!isOpen) return;
    setForm(
      initial
        ? { title: initial.title, price: initial.price, duration: initial.duration ?? "", targetAudience: initial.targetAudience ?? "" }
        : EMPTY,
    );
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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <div className={styles.overlay} onClick={onClose} role="dialog" aria-modal="true">
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <h2 className={styles.title}>{initial ? "Modifier l'animation" : "Ajouter une animation"}</h2>
          <button className={styles.closeBtn} onClick={onClose} aria-label="Fermer">✕</button>
        </div>

        <form onSubmit={handleSubmit} className={styles.form} noValidate>
          <InputField id="title" name="title" type="text" label="Titre" value={form.title} onChange={handleChange} required />
          <InputField id="price" name="price" type="number" label="Prix (€)" value={form.price} onChange={handleChange} required />
          <InputField id="duration" name="duration" type="text" label="Durée" value={form.duration ?? ""} onChange={handleChange} placeholder="Ex : 1 jour" />
          <InputField id="targetAudience" name="targetAudience" type="text" label="Public cible" value={form.targetAudience ?? ""} onChange={handleChange} placeholder="Ex : Managers" />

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
