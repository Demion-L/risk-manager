import { createContext } from "react";

export type AuthMessage =
  | { type: 'LOGIN'; payload: { user: string } }
  | { type: 'LOGOUT'; payload: Record<string, never> }
  | { type: 'SYNC_REQUEST'; payload: Record<string, never> }
  | { type: 'SYNC_RESPONSE'; payload: { user: string | null } };

export type AuthContextValue = {
  user: string | null;
  login: (username: string) => void;
  logout: () => void;
  supportsMultiTab: boolean;
};

export const AuthContext = createContext<AuthContextValue | undefined>(undefined);