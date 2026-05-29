import { beforeEach, describe, expect, it, vi } from "vitest";
import { MemoryRouter } from "react-router-dom";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import ProfilePage from "./ProfilePage";
import { AuthContext, type AuthContextValue } from "../../hooks/use-auth";
import * as profileApi from "../../api/profile-api";

const navigateMock = vi.fn();

vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual<typeof import("react-router-dom")>("react-router-dom");
  return {
    ...actual,
    useNavigate: () => navigateMock,
  };
});

const defaultAuthContext: AuthContextValue = {
  isAuthenticated: true,
  user: null,
  token: null,
  loading: false,
  error: null,
  login: vi.fn(),
  logout: vi.fn().mockResolvedValue(undefined),
  setUser: vi.fn(),
  clearError: vi.fn(),
};

const renderWithProviders = (authContext: AuthContextValue = defaultAuthContext) => {
  return render(
    <MemoryRouter>
      <AuthContext.Provider value={authContext}>
        <ProfilePage />
      </AuthContext.Provider>
    </MemoryRouter>,
  );
};

describe("ProfilePage integration", () => {
  beforeEach(() => {
    vi.clearAllMocks();

    vi.spyOn(profileApi, "getMyProfile").mockResolvedValue({
      success: true,
      data: {
        id: "u-1",
        email: "user@example.com",
        firstName: "Alice",
        lastName: "Martin",
        role: "user",
        phone: null,
        address: null,
      },
    });

    vi.spyOn(profileApi, "updateMyProfile").mockResolvedValue({
      success: true,
      data: {
        id: "u-1",
        email: "user@example.com",
        firstName: "Aline",
        lastName: "Martin",
        role: "user",
        phone: null,
        address: null,
      },
      message: "ok",
    });

    vi.spyOn(profileApi, "changeMyPassword").mockResolvedValue({
      success: true,
      message: "ok",
    });

    vi.spyOn(profileApi, "deleteMyAccount").mockResolvedValue({
      success: true,
      message: "ok",
    });
  });

  it("charge le profil et permet la mise a jour", async () => {
    renderWithProviders();

    await screen.findByDisplayValue("Alice");

    fireEvent.change(screen.getByLabelText("Prenom *"), {
      target: { value: "Aline" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Enregistrer mes informations" }));

    await waitFor(() => {
      expect(profileApi.updateMyProfile).toHaveBeenCalled();
    });
  });

  it("deconnecte et redirige apres changement de mot de passe", async () => {
    const authContext = {
      ...defaultAuthContext,
      logout: vi.fn().mockResolvedValue(undefined),
    };

    renderWithProviders(authContext);
    await screen.findByDisplayValue("Alice");

    fireEvent.change(screen.getByLabelText("Mot de passe actuel"), {
      target: { value: "OldPassword1" },
    });
    fireEvent.change(screen.getByLabelText("Nouveau mot de passe"), {
      target: { value: "NewPassword1" },
    });
    fireEvent.change(screen.getByLabelText("Confirmation du nouveau mot de passe"), {
      target: { value: "NewPassword1" },
    });

    fireEvent.click(screen.getByRole("button", { name: "Mettre a jour mon mot de passe" }));

    await waitFor(() => {
      expect(authContext.logout).toHaveBeenCalledTimes(1);
      expect(navigateMock).toHaveBeenCalledWith(
        "/login",
        expect.objectContaining({ replace: true }),
      );
    });
  });

  it("deconnecte et redirige apres suppression de compte", async () => {
    const authContext = {
      ...defaultAuthContext,
      logout: vi.fn().mockResolvedValue(undefined),
    };

    renderWithProviders(authContext);
    await screen.findByDisplayValue("Alice");

    fireEvent.change(screen.getByLabelText("Mot de passe"), {
      target: { value: "Password123" },
    });
    fireEvent.change(screen.getByLabelText("Tapez SUPPRIMER pour confirmer *"), {
      target: { value: "SUPPRIMER" },
    });

    fireEvent.click(screen.getByRole("button", { name: "Supprimer mon compte" }));

    await waitFor(() => {
      expect(authContext.logout).toHaveBeenCalledTimes(1);
      expect(navigateMock).toHaveBeenCalledWith(
        "/login",
        expect.objectContaining({ replace: true }),
      );
    });
  });

  it("affiche une erreur globale quand le chargement profil echoue", async () => {
    vi.spyOn(profileApi, "getMyProfile").mockResolvedValueOnce({
      success: false,
      message: "Profil introuvable",
    });

    renderWithProviders();

    await screen.findByText("Profil introuvable");
    expect(profileApi.getMyProfile).toHaveBeenCalled();
  });
});
