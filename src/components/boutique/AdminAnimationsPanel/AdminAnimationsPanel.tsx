import { useState } from "react";
import type { Animation } from "../../../types/animation";
import { useAdminAnimations } from "../../../hooks/useAdminAnimations";
import Button from "../../common/Button/Button";
import { Alert } from "../../common/Alert/Alert";
import AnimationFormModal from "../AnimationFormModal/AnimationFormModal";
import ConfirmModal from "../../common/ConfirmModal/ConfirmModal";
import styles from "./AdminAnimationsPanel.module.css";

interface Props {
  animations: Animation[];
  onRefetch: () => void;
}

type ModalState =
  | { type: "closed" }
  | { type: "create" }
  | { type: "edit"; animation: Animation };

const AdminAnimationsPanel = ({ animations, onRefetch }: Props) => {
  const { saving, error, create, update, remove } = useAdminAnimations();
  const [modal, setModal] = useState<ModalState>({ type: "closed" });
  const [deleteTarget, setDeleteTarget] = useState<Animation | null>(null);

  const handleSubmit = async (data: Omit<Animation, "id">) => {
    if (modal.type === "create") {
      const result = await create(data);
      if (result) { setModal({ type: "closed" }); onRefetch(); }
    } else if (modal.type === "edit") {
      const result = await update(modal.animation.id, data);
      if (result) { setModal({ type: "closed" }); onRefetch(); }
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    const success = await remove(deleteTarget.id);
    if (success) { setDeleteTarget(null); onRefetch(); }
  };

  return (
    <div className={styles.panel}>
      <div className={styles.panelHeader}>
        <div className={styles.panelTitleRow}>
          <span className={styles.adminBadge}>Admin</span>
          <h3 className={styles.panelTitle}>Gestion des animations</h3>
        </div>
        <Button variant="primary" size="md" onClick={() => setModal({ type: "create" })}>
          + Ajouter
        </Button>
      </div>

      {error && <Alert type="error" message={error} />}

      {animations.length === 0 ? (
        <p className={styles.empty}>Aucune animation enregistrée.</p>
      ) : (
        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Titre</th>
                <th>Prix</th>
                <th>Durée</th>
                <th>Public cible</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {animations.map((animation) => (
                <tr key={animation.id}>
                  <td>{animation.title}</td>
                  <td>{animation.price} €</td>
                  <td>{animation.duration ?? "—"}</td>
                  <td>{animation.targetAudience ?? "—"}</td>
                  <td className={styles.actions}>
                    <Button variant="secondary" size="md" onClick={() => setModal({ type: "edit", animation })}>
                      Modifier
                    </Button>
                    <Button variant="secondary" size="md" onClick={() => setDeleteTarget(animation)}>
                      Supprimer
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <AnimationFormModal
        isOpen={modal.type !== "closed"}
        initial={modal.type === "edit" ? modal.animation : null}
        saving={saving}
        onClose={() => setModal({ type: "closed" })}
        onSubmit={handleSubmit}
      />

      <ConfirmModal
        isOpen={deleteTarget !== null}
        message={`Supprimer l'animation "${deleteTarget?.title}" ? Cette action est irréversible.`}
        confirmLabel="Supprimer"
        isLoading={saving}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
};

export default AdminAnimationsPanel;
