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
  hydrated: boolean;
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
const listeners = new Set<() => void>();
let cachedRaw: string | null = null;
let cachedUser: AuthUser | null = null;

function subscribeAuth(callback: () => void) {
  listeners.add(callback);
  if (typeof window !== "undefined") {
    window.addEventListener("storage", callback);
  }
  return () => {
    listeners.delete(callback);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", callback);
    }
  };
}

function notifyAuth() {
  listeners.forEach((cb) => cb());
}

function getUserSnapshot(): AuthUser | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = sessionStorage.getItem(SESSION_KEY);
    if (raw !== cachedRaw) {
      cachedRaw = raw;
      cachedUser = raw ? (JSON.parse(raw) as AuthUser) : null;
    }
    return cachedUser;
  } catch {
    cachedRaw = null;
    cachedUser = null;
    return null;
  }
}

function getServerUserSnapshot(): AuthUser | null {
  return null;
}

const emptySubscribe = () => () => {};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const user = React.useSyncExternalStore(
    subscribeAuth,
    getUserSnapshot,
    getServerUserSnapshot
  );
  const hydrated = React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  async function signIn(_identifier: string, _credential: string) {
    // TODO: replace with real API — await fetch('/api/auth/login', { method:'POST', body: JSON.stringify({...}) })
    await new Promise((r) => setTimeout(r, 1200));
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(DEV_MOCK_USER));
    notifyAuth();
  }

  function signOut() {
    sessionStorage.removeItem(SESSION_KEY);
    window.desktopApp?.clearHistory?.();
    notifyAuth();
    router.replace("/");
  }

  return (
    <AuthContext.Provider value={{ user, hydrated, signIn, signOut }}>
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
  const { user, hydrated } = useAuth();
  const router = useRouter();
  React.useEffect(() => {
    if (hydrated && user) router.replace("/dashboard");
  }, [hydrated, user, router]);
}

/** Redirect to / if not authenticated */
export function useRequireAuth(): AuthUser {
  const { user, hydrated } = useAuth();
  const router = useRouter();
  React.useEffect(() => {
    if (hydrated && !user) router.replace("/");
  }, [hydrated, user, router]);
  return user ?? ({ name: "", email: "", role: "", company: "" } as AuthUser);
}
