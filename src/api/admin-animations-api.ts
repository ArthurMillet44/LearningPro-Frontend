import { authenticatedFetch } from "./auth-fetch-api";
import type { Animation } from "../types/animation";

type AnimationPayload = Omit<Animation, "id">;

const normalizePayload = (data: AnimationPayload) => ({
  title: data.title.trim(),
  price: Number(data.price),
  duration: data.duration?.trim() || null,
  targetAudience: data.targetAudience?.trim() || null,
  programme: data.programme?.trim() || null,
  teachingMethod: data.teachingMethod?.trim() || null,
  modality: data.modality?.trim() || null,
  cpfEligible: Boolean(data.cpfEligible),
  maxParticipants: data.maxParticipants?.trim() || null,
  sessions: data.sessions?.trim() || null,
  reference: data.reference?.trim() || null,
});

export const createAnimation = async (data: AnimationPayload): Promise<Animation> => {
  const response = await authenticatedFetch("/api/animations", {
    method: "POST",
    body: JSON.stringify(normalizePayload(data)),
  });
  if (!response.ok) throw new Error(`Erreur HTTP: ${response.status}`);
  const body = await response.json();
  return body.animation;
};

export const updateAnimation = async (id: number, data: AnimationPayload): Promise<Animation> => {
  const response = await authenticatedFetch(`/api/animations/${id}`, {
    method: "PATCH",
    body: JSON.stringify(normalizePayload(data)),
  });
  if (!response.ok) throw new Error(`Erreur HTTP: ${response.status}`);
  const body = await response.json();
  return body.animation;
};

export const deleteAnimation = async (id: number): Promise<void> => {
  const response = await authenticatedFetch(`/api/animations/${id}`, {
    method: "DELETE",
  });
  if (!response.ok) throw new Error(`Erreur HTTP: ${response.status}`);
};
