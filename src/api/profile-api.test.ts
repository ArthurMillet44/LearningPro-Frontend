import { describe, expect, it, vi, beforeEach } from "vitest";
import { authenticatedFetch } from "./auth-fetch-api";
import { changeMyPassword, mapProfileUpdatePayload, updateMyProfile } from "./profile-api";

vi.mock("./auth-fetch-api", () => ({
  authenticatedFetch: vi.fn(),
}));

const mockAuthenticatedFetch = vi.mocked(authenticatedFetch);

describe("profile-api payload mapping", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("convertit phone et address vides en null", () => {
    const payload = mapProfileUpdatePayload({
      firstName: "  Lucie ",
      lastName: " Martin  ",
      phone: "",
      address: "   ",
    });

    expect(payload).toEqual({
      firstName: "Lucie",
      lastName: "Martin",
      phone: null,
      address: null,
    });
  });

  it("n envoie que les champs autorises pour PATCH /api/auth/me", async () => {
    mockAuthenticatedFetch.mockResolvedValue({
      ok: true,
      json: async () => ({
        user: {
          id: "u-1",
          email: "test@example.com",
          firstName: "Alice",
          lastName: "Doe",
          role: "user",
        },
      }),
    } as unknown as Response);

    await updateMyProfile({
      firstName: "Alice",
      lastName: "Doe",
      phone: "+33 6 10 20 30 40",
      address: "Paris",
    });

    expect(mockAuthenticatedFetch).toHaveBeenCalledWith(
      "/api/auth/me",
      expect.objectContaining({ method: "PATCH" }),
    );

    const callOptions = mockAuthenticatedFetch.mock.calls[0][1] as RequestInit;
    const sentPayload = JSON.parse(String(callOptions.body));
    expect(sentPayload).toEqual({
      firstName: "Alice",
      lastName: "Doe",
      phone: "+33 6 10 20 30 40",
      address: "Paris",
    });
    expect(sentPayload.email).toBeUndefined();
    expect(sentPayload.role).toBeUndefined();
    expect(sentPayload.passwordHash).toBeUndefined();
  });

  it("utilise strictement PATCH /api/auth/me pour la mise a jour", async () => {
    mockAuthenticatedFetch.mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({
        user: {
          id: "u-2",
          email: "strict@example.com",
          firstName: "Lea",
          lastName: "Durand",
          role: "user",
        },
      }),
    } as unknown as Response);

    const result = await updateMyProfile({
      firstName: "Lea",
      lastName: "Durand",
      phone: "",
      address: "",
    });

    expect(result.success).toBe(true);
    expect(mockAuthenticatedFetch).toHaveBeenCalledTimes(1);
    expect(mockAuthenticatedFetch).toHaveBeenCalledWith(
      "/api/auth/me",
      expect.objectContaining({ method: "PATCH" }),
    );
  });

  it("utilise strictement PATCH /api/auth/me/password avec currentPassword/newPassword", async () => {
    mockAuthenticatedFetch.mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({ message: "ok" }),
    } as unknown as Response);

    const result = await changeMyPassword({
      currentPassword: "OldPassword1",
      newPassword: "NewPassword1",
    });

    expect(result.success).toBe(true);
    expect(mockAuthenticatedFetch).toHaveBeenCalledTimes(1);
    expect(mockAuthenticatedFetch).toHaveBeenCalledWith(
      "/api/auth/me/password",
      expect.objectContaining({ method: "PATCH" }),
    );

    const callOptions = mockAuthenticatedFetch.mock.calls[0][1] as RequestInit;
    const sentPayload = JSON.parse(String(callOptions.body));
    expect(sentPayload).toEqual({
      currentPassword: "OldPassword1",
      newPassword: "NewPassword1",
    });
  });
});
