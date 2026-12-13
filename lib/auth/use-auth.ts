"use client";
import { useCallback, useEffect, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { getSupabase } from "./client";
import { SUPABASE_KEY, SUPABASE_URL } from "./config";

export type AuthState = { status: "loading" } | { status: "anon" } | { status: "user"; user: User };

export function useAuth() {
  const [state, setState] = useState<AuthState>({ status: "loading" });
  useEffect(() => {
    const sb = getSupabase();
    sb.auth.getSession().then(({ data }) => setState(data.session?.user ? { status: "user", user: data.session.user } : { status: "anon" }));
    const { data: sub } = sb.auth.onAuthStateChange((_e, s) => setState(s?.user ? { status: "user", user: s.user } : { status: "anon" }));
    return () => sub.subscription.unsubscribe();
  }, []);
  const signOut = useCallback(async () => { await getSupabase().auth.signOut(); }, []);
  return { state, signOut };
}
export const displayName = (u: User) => (u.user_metadata?.display_name as string) || (u.user_metadata?.name as string) || u.email?.split("@")[0] || "Account";

let answer: Promise<boolean> | null = null;
/** True once Google sign-in is switched on for the project, so the button never leads to an error. */
export function useGoogleEnabled(): boolean {
  const [on, setOn] = useState(false);
  useEffect(() => {
    let alive = true;
    answer ??= fetch(`${SUPABASE_URL}/auth/v1/settings`, { headers: { apikey: SUPABASE_KEY } }).then((r) => (r.ok ? r.json() : null)).then((j) => j?.external?.google === true).catch(() => { answer = null; return false; });
    answer.then((v) => { if (alive) setOn(v); });
    return () => { alive = false; };
  }, []);
  return on;
}
