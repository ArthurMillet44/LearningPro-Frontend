import type { ReactNode } from "react";
import { AuthContext, useAuthState } from "../../../hooks/use-auth";

interface AuthProviderProps { children: ReactNode; }

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const value = useAuthState();
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
