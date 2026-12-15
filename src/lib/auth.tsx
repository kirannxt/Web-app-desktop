"use client";

import * as React from "react";
import { useRouter } from "next/navigation";

export interface AuthUser {
  name: string;
  email: string;
  role: string;
  company: string;
}

interface AuthCtx {
  user: AuthUser | null;
  signIn: (identifier: string, credential: string) => Promise<void>;
  signOut: () => void;
}

const AuthContext = React.createContext<AuthCtx | null>(null);

// DEV-ONLY mock — replace with real API call
const DEV_MOCK_USER: AuthUser = {
  name: "Kiran Kumar",
  email: "kiran@saisign.in",
  role: "admin",
  company: "Sai Sign & Graphics",
};

const SESSION_KEY = "saibooks_user";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = React.useState<AuthUser | null>(() => {
    if (typeof window === "undefined") return null;
    try {
      const raw = sessionStorage.getItem(SESSION_KEY);
      return raw ? (JSON.parse(raw) as AuthUser) : null;
    } catch {
      return null;
    }
  });

  async function signIn(_identifier: string, _credential: string) {
    // TODO: replace with real API — await fetch('/api/auth/login', { method:'POST', body: JSON.stringify({...}) })
    await new Promise((r) => setTimeout(r, 1200));
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(DEV_MOCK_USER));
    setUser(DEV_MOCK_USER);
  }

  function signOut() {
    sessionStorage.removeItem(SESSION_KEY);
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthCtx {
  const ctx = React.useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}

/** Redirect to /dashboard if already authenticated */
export function useRequireGuest() {
  const { user } = useAuth();
  const router = useRouter();
  React.useEffect(() => {
    if (user) router.replace("/dashboard");
  }, [user, router]);
}

/** Redirect to / if not authenticated */
export function useRequireAuth(): AuthUser {
  const { user, signOut } = useAuth();
  const router = useRouter();
  React.useEffect(() => {
    if (!user) router.replace("/");
  }, [user, router]);
  return user ?? ({ name: "", email: "", role: "", company: "" } as AuthUser);
}
