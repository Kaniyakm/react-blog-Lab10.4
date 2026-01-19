import { createContext, useContext, useState } from "react";

/**
 * Shape of authentication context
 */
type AuthContextType = {
  isAuthenticated: boolean;
  login: () => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  /**
   * Tracks whether user is logged in
   */
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Simulates logging in
  const login = () => setIsAuthenticated(true);

  // Simulates logging out
  const logout = () => setIsAuthenticated(false);

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

