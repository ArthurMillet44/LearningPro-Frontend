import { authenticatedFetch } from "./auth-fetch-api";
import type { User } from "../types/auth";
import type { ProfileUpdateInput } from "../types/profile";

interface ApiResult<T> {
  success: boolean;
  message?: string;
  data?: T;
}

const normalizeUser = (rawUser: Partial<User> & { userId?: string }): User => ({
  id: rawUser.id ?? rawUser.userId ?? "",
  email: rawUser.email ?? "",
  firstName: rawUser.firstName ?? "",
  lastName: rawUser.lastName ?? "",
  role: rawUser.role ?? "",
  phone: rawUser.phone ?? undefined,
  address: rawUser.address ?? undefined,
  avatar: rawUser.avatar ?? undefined,
  createdAt: rawUser.createdAt ?? undefined,
});

const parseErrorMessage = async (
  response: Response,
  fallbackMessage: string,
): Promise<string> => {
  const body = await response.json().catch(() => ({} as { message?: string }));
  return body.message ?? fallbackMessage;
};

export const mapProfileUpdatePayload = (input: ProfileUpdateInput): ProfileUpdateInput => {
  const payload: ProfileUpdateInput = {
    firstName: input.firstName.trim(),
    lastName: input.lastName.trim(),
  };

  if (Object.prototype.hasOwnProperty.call(input, "phone")) {
    const phoneValue = (input.phone ?? "").trim();
    payload.phone = phoneValue.length > 0 ? phoneValue : null as unknown as string;
  }

  if (Object.prototype.hasOwnProperty.call(input, "address")) {
    const addressValue = (input.address ?? "").trim();
    payload.address = addressValue.length > 0 ? addressValue : null as unknown as string;
  }

  return payload;
};

export const getMyProfile = async (): Promise<ApiResult<User>> => {
  const response = await authenticatedFetch("/api/auth/me", { method: "GET" });

  if (!response.ok) {
    return {
      success: false,
      message: await parseErrorMessage(response, "Impossible de charger le profil."),
    };
  }

  const body = await response.json().catch(() => ({} as { user?: User }));
  const rawUser = body.user ?? (body as User);

  return {
    success: true,
    data: normalizeUser(rawUser),
  };
};

export const updateMyProfile = async (
  input: ProfileUpdateInput,
): Promise<ApiResult<User>> => {
  const payload = mapProfileUpdatePayload(input);
  const response = await authenticatedFetch("/api/auth/me", {
    method: "PATCH",
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    return {
      success: false,
      message: await parseErrorMessage(response, "La mise a jour du profil a echoue."),
    };
  }

  const body = await response.json().catch(() => ({} as { user?: User }));
  const rawUser = body.user ?? (body as User);

  return {
    success: true,
    message: body.message,
    data: normalizeUser(rawUser),
  };
};

export const changeMyPassword = async (payload: {
  currentPassword: string;
  newPassword: string;
}): Promise<ApiResult<null>> => {
  const response = await authenticatedFetch("/api/auth/me/password", {
    method: "PATCH",
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    return {
      success: false,
      message: await parseErrorMessage(response, "Le changement de mot de passe a echoue."),
    };
  }

  const body = await response.json().catch(() => ({} as { message?: string }));
  return {
    success: true,
    message: body.message,
  };
};

export const deleteMyAccount = async (payload: {
  password: string;
}): Promise<ApiResult<null>> => {
  const response = await authenticatedFetch("/api/auth/account", {
    method: "DELETE",
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    return {
      success: false,
      message: await parseErrorMessage(response, "La suppression du compte a echoue."),
    };
  }

  const body = await response.json().catch(() => ({} as { message?: string }));
  return {
    success: true,
    message: body.message,
  };
};
