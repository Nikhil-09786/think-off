"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { User } from "@/types";
import { SEED_CURRENT_USER, SEED_USERS } from "./seed-data";

interface AuthContextType {
  user: User;
  isAuthenticated: boolean;
  theme: "dark" | "light";
  toggleTheme: () => void;
  showOnboarding: boolean;
  setShowOnboarding: (val: boolean) => void;
  updateProfile: (data: Partial<User>) => Promise<void>;
  switchUser: (username: string) => void;
  availableUsers: User[];
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User>(SEED_CURRENT_USER);
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [showOnboarding, setShowOnboarding] = useState<boolean>(false);

  // Initialize theme
  useEffect(() => {
    const savedTheme = localStorage.getItem("thinkoff_theme") as "dark" | "light" | null;
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.classList.toggle("dark", savedTheme === "dark");
    } else {
      document.documentElement.classList.add("dark");
    }
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    localStorage.setItem("thinkoff_theme", next);
    document.documentElement.classList.toggle("dark", next === "dark");
  };

  const updateProfile = async (data: Partial<User>) => {
    try {
      const res = await fetch("/api/auth/me", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (json.success && json.user) {
        setUser(json.user);
      } else {
        setUser((prev) => ({ ...prev, ...data }));
      }
    } catch {
      setUser((prev) => ({ ...prev, ...data }));
    }
  };

  const switchUser = (username: string) => {
    const found = SEED_USERS.find((u) => u.username === username);
    if (found) {
      setUser(found);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: true,
        theme,
        toggleTheme,
        showOnboarding,
        setShowOnboarding,
        updateProfile,
        switchUser,
        availableUsers: SEED_USERS,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
}
