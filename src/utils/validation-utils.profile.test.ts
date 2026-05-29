import { describe, expect, it } from "vitest";
import {
  validateProfileUpdateForm,
  validateChangePasswordForm,
  validateDeleteAccountForm,
} from "./validation-utils";

describe("validation-utils profile flows", () => {
  it("valide un formulaire profil correct", () => {
    const errors = validateProfileUpdateForm({
      firstName: "  Marie  ",
      lastName: " Durand ",
      phone: "+33 6 12 34 56 78",
      address: "3 rue du test",
    });

    expect(errors).toEqual({});
  });

  it("retourne les erreurs sur noms vides, telephone invalide et adresse trop longue", () => {
    const errors = validateProfileUpdateForm({
      firstName: "   ",
      lastName: "",
      phone: "abc",
      address: "a".repeat(256),
    });

    expect(errors.firstName).toBeTruthy();
    expect(errors.lastName).toBeTruthy();
    expect(errors.phone).toBeTruthy();
    expect(errors.address).toBeTruthy();
  });

  it("bloque un changement de mot de passe invalide", () => {
    const errors = validateChangePasswordForm({
      currentPassword: "Password123",
      newPassword: "Password123",
      confirmPassword: "Password12",
    });

    expect(errors.newPassword).toContain("different");
    expect(errors.confirmPassword).toContain("correspondent");
  });

  it("exige le mot cle de confirmation pour la suppression", () => {
    const errors = validateDeleteAccountForm({
      password: "",
      confirmationText: "supprimer-moi",
    });

    expect(errors.password).toBeTruthy();
    expect(errors.confirmationText).toContain("SUPPRIMER");
  });
});
