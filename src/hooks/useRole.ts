import { useAuth } from "./use-auth";

export const useRole = () => {
  const { user } = useAuth();
  return {
    role: user?.role ?? null,
    isAdmin: user?.role === "Admin",
  };
};
