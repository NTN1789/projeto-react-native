import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

type AuthState = { isLoading: boolean; isAuthed: boolean };
type AuthCtx = {
  state: AuthState;
  signIn: (user: string, pass: string) => Promise<boolean>;
  signOut: () => Promise<void>;
};

const KEY = "helpdesk.session";
const Ctx = createContext<AuthCtx | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AuthState>({ isLoading: true, isAuthed: false });

  useEffect(() => {
    (async () => {
      const v = await AsyncStorage.getItem(KEY);
      setState({ isLoading: false, isAuthed: v === "1" });
    })();
  }, []);

 async function signIn(user: string, pass: string) {
  const ok = user === "admin" && pass === "123";
  if (ok) {
    await AsyncStorage.setItem(KEY, "1");
    setState({ isLoading: false, isAuthed: true });
  } else {
    await AsyncStorage.removeItem(KEY);
    setState({ isLoading: false, isAuthed: false });
  }
  return ok;
}
  async function signOut() {
    await AsyncStorage.removeItem(KEY);
    setState({ isLoading: false, isAuthed: false });
  }

  const value = useMemo(() => ({ state, signIn, signOut }), [state]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAuth() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}