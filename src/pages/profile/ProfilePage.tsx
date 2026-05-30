import { useEffect, useMemo, useRef, useState, type ChangeEvent } from "react";
import { useNavigate } from "react-router-dom";
import ContentSection from "../../components/common/ContentSection/ContentSection";
import Paragraph from "../../components/common/Paragraph/Paragraph";
import InputField from "../../components/common/InputField/InputField";
import PasswordField from "../../components/common/PasswordField/PasswordField";
import Button from "../../components/common/Button/Button";
import { Alert } from "../../components/common/Alert/Alert";
import PurchaseHistory from "../../components/profile/PurchaseHistory/PurchaseHistory";
import { useAuth } from "../../hooks/use-auth";
import { useProfile } from "../../hooks/useProfile";
import { useChangePassword } from "../../hooks/useChangePassword";
import { useDeleteAccount } from "../../hooks/useDeleteAccount";
import { useTransactions } from "../../hooks/useTransactions";
import type {
  ChangePasswordFormData,
  DeleteAccountFormData,
  ProfileUpdateInput,
} from "../../types/profile";
import styles from "./ProfilePage.module.css";

type ProfileFormDraft = Partial<ProfileUpdateInput>;
type Tab = "profile" | "purchases";

const INITIAL_PROFILE_FORM: ProfileFormDraft = {};

const INITIAL_PASSWORD_FORM: ChangePasswordFormData = {
  currentPassword: "",
  newPassword: "",
  confirmPassword: "",
};

const INITIAL_DELETE_FORM: DeleteAccountFormData = {
  password: "",
  confirmationText: "",
};

export const ProfilePage = () => {
  const navigate = useNavigate();
  const { logout, setUser } = useAuth();

  const {
    profile,
    loading,
    saving,
    error,
    successMessage,
    fieldErrors,
    loadProfile,
    saveProfile,
    clearMessages,
  } = useProfile();

  const {
    loading: passwordLoading,
    error: passwordError,
    successMessage: passwordSuccess,
    fieldErrors: passwordFieldErrors,
    submitChangePassword,
    clearMessages: clearPasswordMessages,
  } = useChangePassword();

  const {
    loading: deleteLoading,
    error: deleteError,
    successMessage: deleteSuccess,
    fieldErrors: deleteFieldErrors,
    submitDeleteAccount,
    clearMessages: clearDeleteMessages,
  } = useDeleteAccount();

  const { transactions, loading: txLoading, error: txError, loadTransactions } = useTransactions();
  const txTriggeredRef = useRef(false);

  const [activeTab, setActiveTab] = useState<Tab>("profile");
  const [profileForm, setProfileForm] = useState<ProfileFormDraft>(INITIAL_PROFILE_FORM);
  const [passwordForm, setPasswordForm] = useState<ChangePasswordFormData>(INITIAL_PASSWORD_FORM);
  const [deleteForm, setDeleteForm] = useState<DeleteAccountFormData>(INITIAL_DELETE_FORM);

  useEffect(() => {
    void loadProfile();
  }, [loadProfile]);

  useEffect(() => {
    if (activeTab === "purchases" && profile?.id && !txTriggeredRef.current) {
      txTriggeredRef.current = true;
      void loadTransactions(profile.id);
    }
  }, [activeTab, profile?.id, loadTransactions]);

  const profileSectionDisabled = useMemo(
    () => loading || saving || !profile,
    [loading, saving, profile],
  );

  const resolvedProfileForm = useMemo<ProfileUpdateInput>(() => ({
    firstName: profileForm.firstName ?? profile?.firstName ?? "",
    lastName: profileForm.lastName ?? profile?.lastName ?? "",
    phone: profileForm.phone ?? profile?.phone ?? "",
    address: profileForm.address ?? profile?.address ?? "",
  }), [profileForm, profile]);

  const handleProfileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    clearMessages();
    setProfileForm((prev) => ({ ...prev, [name]: value }));
  };

  const handlePasswordChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    clearPasswordMessages();
    setPasswordForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleDeleteChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    clearDeleteMessages();
    setDeleteForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleProfileSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = await saveProfile(resolvedProfileForm);

    if (result.success && result.user) {
      setUser(result.user);
      setProfileForm({});
    }
  };

  const handlePasswordSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const success = await submitChangePassword(passwordForm);
    if (!success) return;

    await logout();
    navigate("/login", {
      replace: true,
      state: { signupMessage: "Mot de passe modifie. Reconnectez-vous." },
    });
  };

  const handleDeleteSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const success = await submitDeleteAccount(deleteForm);
    if (!success) return;

    await logout();
    navigate("/login", {
      replace: true,
      state: { signupMessage: "Compte supprime avec succes." },
    });
  };

  return (
    <div className={styles.page}>
      <ContentSection maxWidth="medium">

        <nav className={styles.tabNav} role="tablist">
          <button
            role="tab"
            aria-selected={activeTab === "profile"}
            className={`${styles.tabBtn} ${activeTab === "profile" ? styles.tabBtnActive : ""}`}
            onClick={() => setActiveTab("profile")}
          >
            Mon espace
          </button>
          <button
            role="tab"
            aria-selected={activeTab === "purchases"}
            className={`${styles.tabBtn} ${activeTab === "purchases" ? styles.tabBtnActive : ""}`}
            onClick={() => setActiveTab("purchases")}
          >
            Historique d'achat
          </button>
        </nav>

        {activeTab === "profile" && (
          <>
            <header className={styles.header}>
              <h1 className={styles.title}>Gestion de mon profil</h1>
              <Paragraph align="left">
                Modifiez vos informations personnelles, mettez a jour votre mot de passe et gerez votre compte en toute autonomie.
              </Paragraph>
            </header>

            <section className={styles.section} aria-labelledby="profile-info-title">
              <h2 id="profile-info-title" className={styles.sectionTitle}>Informations personnelles</h2>

              {error && <Alert type="error" message={error} onClose={clearMessages} />}
              {successMessage && <Alert type="success" message={successMessage} onClose={clearMessages} />}

              <form onSubmit={handleProfileSubmit} className={styles.form} noValidate>
                <InputField
                  id="email"
                  name="email"
                  type="email"
                  label="Email"
                  value={profile?.email ?? ""}
                  readOnly
                  disabled
                />

                <InputField
                  id="role"
                  name="role"
                  type="text"
                  label="Role"
                  value={profile?.role ?? ""}
                  readOnly
                  disabled
                />

                <InputField
                  id="firstName"
                  name="firstName"
                  type="text"
                  label="Prenom"
                  value={resolvedProfileForm.firstName}
                  onChange={handleProfileChange}
                  error={fieldErrors.firstName}
                  disabled={profileSectionDisabled}
                  required
                />

                <InputField
                  id="lastName"
                  name="lastName"
                  type="text"
                  label="Nom"
                  value={resolvedProfileForm.lastName}
                  onChange={handleProfileChange}
                  error={fieldErrors.lastName}
                  disabled={profileSectionDisabled}
                  required
                />

                <InputField
                  id="phone"
                  name="phone"
                  type="tel"
                  label="Telephone"
                  value={resolvedProfileForm.phone ?? ""}
                  onChange={handleProfileChange}
                  error={fieldErrors.phone}
                  disabled={profileSectionDisabled}
                  placeholder="Optionnel"
                />

                <InputField
                  id="address"
                  name="address"
                  type="text"
                  label="Adresse"
                  value={resolvedProfileForm.address ?? ""}
                  onChange={handleProfileChange}
                  error={fieldErrors.address}
                  disabled={profileSectionDisabled}
                  placeholder="Optionnel"
                />

                <Button type="submit" variant="primary" size="md" isLoading={saving} disabled={profileSectionDisabled}>
                  Enregistrer mes informations
                </Button>
              </form>
            </section>

            <section className={styles.section} aria-labelledby="security-title">
              <h2 id="security-title" className={styles.sectionTitle}>Securite du compte</h2>

              {passwordError && <Alert type="error" message={passwordError} onClose={clearPasswordMessages} />}
              {passwordSuccess && <Alert type="success" message={passwordSuccess} onClose={clearPasswordMessages} />}

              <form onSubmit={handlePasswordSubmit} className={styles.form} noValidate>
                <PasswordField
                  id="currentPassword"
                  name="currentPassword"
                  label="Mot de passe actuel"
                  value={passwordForm.currentPassword}
                  onChange={handlePasswordChange}
                  error={passwordFieldErrors.currentPassword}
                  autoComplete="current-password"
                  disabled={passwordLoading}
                  required
                />

                <PasswordField
                  id="newPassword"
                  name="newPassword"
                  label="Nouveau mot de passe"
                  value={passwordForm.newPassword}
                  onChange={handlePasswordChange}
                  error={passwordFieldErrors.newPassword}
                  autoComplete="new-password"
                  disabled={passwordLoading}
                  required
                />

                <PasswordField
                  id="confirmPassword"
                  name="confirmPassword"
                  label="Confirmation du nouveau mot de passe"
                  value={passwordForm.confirmPassword}
                  onChange={handlePasswordChange}
                  error={passwordFieldErrors.confirmPassword}
                  autoComplete="new-password"
                  disabled={passwordLoading}
                  required
                />

                <Button type="submit" variant="secondary" size="md" isLoading={passwordLoading} disabled={passwordLoading}>
                  Mettre a jour mon mot de passe
                </Button>
              </form>
            </section>

            <section className={styles.dangerSection} aria-labelledby="danger-title">
              <h2 id="danger-title" className={styles.sectionTitle}>Suppression du compte</h2>
              <Paragraph align="left">
                Cette action est definitive. Vos donnees seront supprimees et vous serez deconnecte immediatement.
              </Paragraph>

              {deleteError && <Alert type="error" message={deleteError} onClose={clearDeleteMessages} />}
              {deleteSuccess && <Alert type="success" message={deleteSuccess} onClose={clearDeleteMessages} />}

              <form onSubmit={handleDeleteSubmit} className={styles.form} noValidate>
                <PasswordField
                  id="deletePassword"
                  name="password"
                  label="Mot de passe"
                  value={deleteForm.password}
                  onChange={handleDeleteChange}
                  error={deleteFieldErrors.password}
                  autoComplete="current-password"
                  disabled={deleteLoading}
                  required
                />

                <InputField
                  id="confirmationText"
                  name="confirmationText"
                  type="text"
                  label="Tapez SUPPRIMER pour confirmer"
                  value={deleteForm.confirmationText}
                  onChange={handleDeleteChange}
                  error={deleteFieldErrors.confirmationText}
                  disabled={deleteLoading}
                  required
                />

                <Button type="submit" variant="ghost" size="md" isLoading={deleteLoading} disabled={deleteLoading}>
                  Supprimer mon compte
                </Button>
              </form>
            </section>
          </>
        )}

        {activeTab === "purchases" && (
          <section className={styles.section} aria-labelledby="purchases-title">
            <h2 id="purchases-title" className={styles.sectionTitle}>Historique d'achat</h2>
            <PurchaseHistory transactions={transactions} loading={txLoading} error={txError} />
          </section>
        )}

      </ContentSection>
    </div>
  );
};

export default ProfilePage;
