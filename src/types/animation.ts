export interface Animation {
  id: number;
  title: string;
  price: number;
  duration: string | null;
  targetAudience: string | null;
  programme: string | null;
  teachingMethod: string | null;
  modality: string | null;
  cpfEligible: boolean;
  maxParticipants: string | null;
  sessions: string | null;
  reference: string | null;
}

export const display = (value: string | null): string => value ?? "Non renseigné";

export const displayCpf = (value: boolean): string =>
  value ? "Éligible" : "Non éligible";

export const displayProgramme = (value: string | null): string[] =>
  value ? value.split("\n").filter(Boolean) : [];
