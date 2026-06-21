import React, { createContext, useState, useContext } from "react";

// ─────────────────────────────────────────────
// AuthContext — keeps track of whether the admin is logged in,
// accessible from any component without passing props manually.
// ─────────────────────────────────────────────

const AuthContext = createContext();

export function AuthProvider({ children }) {
  // Check localStorage on first load to see if admin is already logged in
  const [token, setToken] = useState(localStorage.getItem("adminToken"));

  const login = (newToken) => {
    localStorage.setItem("adminToken", newToken);
    setToken(newToken);
  };

  const logout = () => {
    localStorage.removeItem("adminToken");
    setToken(null);
  };

  const isLoggedIn = !!token;

  return (
    <AuthContext.Provider value={{ token, login, logout, isLoggedIn }}>
      {children}
    </AuthContext.Provider>
  );
}

// Custom hook to use auth context easily: const { isLoggedIn } = useAuth();
export function useAuth() {
  return useContext(AuthContext);
}
