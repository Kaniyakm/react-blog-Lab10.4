import { useContext } from "react";
import { AuthContext } from "./AuthContext";

/**
 * useAuth
 * -------
 * Custom hook to access authentication state
 */
export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }

  return context;
}

