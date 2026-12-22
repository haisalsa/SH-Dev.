import { useState, useEffect } from "react";
import { AuthContext } from "./AuthContext";

import {
  login as loginRequest,
  logout as logoutRequest,
  getCurrentUser,
} from "../services/authService";

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function checkAuth() {
      try {
        const data = await getCurrentUser();

        if (active) setUser(data);
      } catch (error) {
        if (error.response?.status !== 401) console.error(error);

        if (active) setUser(null);
      } finally {
        if (active) setLoading(false);
      }
    }

    function handleSessionExpired() {
      setUser(null);
    }

    window.addEventListener("auth:expired", handleSessionExpired);

    checkAuth();

    return () => {
      active = false;

      window.removeEventListener("auth:expired", handleSessionExpired);
    };
  }, []);

  async function login(email, password) {
    const data = await loginRequest(email, password);
    setUser(data);
    return data;
  }

  async function logout() {
    try {
      await logoutRequest();
    } catch (error) {
      if (error.response?.status !== 401) {
        throw error;
      }
    }

    setUser(null);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated: Boolean(user),
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
