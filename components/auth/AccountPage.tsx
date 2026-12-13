"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { getSupabase } from "@/lib/auth/client";
import { useAuth } from "@/lib/auth/use-auth";
import { signInHref } from "@/lib/auth/redirect";
import { Notice } from "./Notice";

type Note = { kind: "success" | "error"; text: string } | null;

export default function AccountPage() {
  const { state, signOut } = useAuth();
  const user = state.status === "user" ? state.user : null;
  const [name, setName] = useState("");
  const [nameNote, setNameNote] = useState<Note>(null);
  const [pw, setPw] = useState(""); const [pw2, setPw2] = useState("");
  const [pwNote, setPwNote] = useState<Note>(null);
  useEffect(() => { if (user) setName((user.user_metadata?.display_name as string) || (user.user_metadata?.name as string) || ""); }, [user]);

  if (state.status === "loading") return <div className="container-page py-16 text-center text-muted-foreground" role="status">Checking your account…</div>;
  if (!user) return (
    <div className="container-page py-20 text-center">
      <h1 className="text-4xl font-semibold">Sign in to see your account</h1>
      <Link href={signInHref("/account")} className="btn-gold mt-6 inline-flex">Sign in</Link>
    </div>
  );
  const saveName = async (e: React.FormEvent) => {
    e.preventDefault(); setNameNote(null);
    const v = name.trim().slice(0, 40);
    const { error } = await getSupabase().auth.updateUser({ data: { display_name: v, name: v } });
    setNameNote(error ? { kind: "error", text: error.message } : { kind: "success", text: "Saved. Your new name shows across Sparkthunder." });
  };
  const savePw = async (e: React.FormEvent) => {
    e.preventDefault(); setPwNote(null);
    if (pw.length < 8) return setPwNote({ kind: "error", text: "Use at least 8 characters." });
    if (pw !== pw2) return setPwNote({ kind: "error", text: "The two passwords do not match." });
    const { error } = await getSupabase().auth.updateUser({ password: pw });
    if (error) return setPwNote({ kind: "error", text: error.message });
    setPw(""); setPw2(""); setPwNote({ kind: "success", text: "Password changed." });
  };
  return (
    <div className="container-page section-pad max-w-2xl">
      <p className="eyebrow">Sparkthunder ID</p>
      <h1 className="section-title">My account</h1>
      <p className="mt-4 text-muted-foreground">Signed in as <strong className="text-foreground">{user.email}</strong></p>
      <form onSubmit={saveName} className="frame mt-8 space-y-4 p-6">
        <h2 className="text-2xl font-semibold">Display name</h2>
        <div><label htmlFor="d-name" className="mb-1.5 block text-sm font-semibold">Name</label><input id="d-name" className="field" maxLength={40} value={name} onChange={(e) => setName(e.target.value)} /></div>
        {nameNote && <Notice kind={nameNote.kind}>{nameNote.text}</Notice>}
        <button className="btn-gold">Save name</button>
      </form>
      <form onSubmit={savePw} className="frame mt-6 space-y-4 p-6">
        <h2 className="text-2xl font-semibold">Change password</h2>
        <div><label htmlFor="p1" className="mb-1.5 block text-sm font-semibold">New password</label><input id="p1" type="password" autoComplete="new-password" className="field" value={pw} onChange={(e) => setPw(e.target.value)} /></div>
        <div><label htmlFor="p2" className="mb-1.5 block text-sm font-semibold">Repeat it</label><input id="p2" type="password" autoComplete="new-password" className="field" value={pw2} onChange={(e) => setPw2(e.target.value)} /></div>
        {pwNote && <Notice kind={pwNote.kind}>{pwNote.text}</Notice>}
        <button className="btn-gold">Change password</button>
      </form>
      <button type="button" onClick={signOut} className="btn-steel mt-6">Sign out</button>
    </div>
  );
}
