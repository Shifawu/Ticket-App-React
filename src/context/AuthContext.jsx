import React, { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useToast } from "./ToastContext";

const AUTH_KEY = "ticketapp_session";
const USERS_KEY = "ticketapp_users";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(!!localStorage.getItem(AUTH_KEY));
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem(AUTH_KEY);
    return raw ? JSON.parse(raw).user : null;
  });
  const navigate = useNavigate();
  const { showToast } = useToast();

  useEffect(() => {
    const onStorage = () => {
      const raw = localStorage.getItem(AUTH_KEY);
      setIsAuthenticated(!!raw);
      setUser(raw ? JSON.parse(raw).user : null);
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  function signup({ name, email, password }) {
    const all = JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
    if (all.find((u) => u.email === email)) {
      showToast("User already exists", "error");
      return false;
    }
    const newUser = { id: Date.now(), name, email, password };
    all.push(newUser);
    localStorage.setItem(USERS_KEY, JSON.stringify(all));
    showToast("Account created. Please login.", "success");
    return true;
  }

  function login({ email, password }) {
    const all = JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
    const found = all.find((u) => u.email === email && u.password === password);
    if (!found) {
      showToast("Invalid credentials", "error");
      return false;
    }
    const session = { token: btoa(email + ":" + Date.now()), user: { id: found.id, name: found.name, email: found.email } };
    localStorage.setItem(AUTH_KEY, JSON.stringify(session));
    setIsAuthenticated(true);
    setUser(session.user);
    showToast("Welcome back!", "success");
    navigate("/dashboard");
    return true;
  }

  function logout() {
    localStorage.removeItem(AUTH_KEY);
    setIsAuthenticated(false);
    setUser(null);
    showToast("Logged out", "success");
    navigate("/auth/login");
  }

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, signup, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
