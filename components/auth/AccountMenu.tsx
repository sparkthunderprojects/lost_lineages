"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, LogOut, Settings } from "lucide-react";
import { displayName, useAuth } from "@/lib/auth/use-auth";
import { createAccountHref, signInHref } from "@/lib/auth/redirect";

const authPage = (p: string) => /^\/(sign-in|create-account|forgot-password)/.test(p);

export function AccountMenu() {
  const { state, signOut } = useAuth();
  const pathname = usePathname() ?? "/";
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const click = (e: MouseEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false); };
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", click); document.addEventListener("keydown", key);
    return () => { document.removeEventListener("mousedown", click); document.removeEventListener("keydown", key); };
  }, [open]);
  const back = authPage(pathname) ? "/" : pathname;
  if (state.status === "loading") return <div className="hidden w-40 sm:block" aria-hidden />;
  if (state.status === "user") {
    const label = displayName(state.user);
    return (
      <div ref={box} className="relative hidden sm:block">
        <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-haspopup="menu" data-testid="account-button" className="flex items-center gap-2 font-display text-xs uppercase tracking-[0.12em] text-foreground/90 hover:text-gold">
          <span aria-hidden className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-b from-gold to-gold-deep text-base font-semibold text-primary-foreground">{label.charAt(0).toUpperCase()}</span>
          <span className="max-w-[8rem] truncate">{label}</span>
          <ChevronDown className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden />
        </button>
        {open && (
          <div role="menu" className="absolute right-0 top-full z-50 mt-3 w-60 border border-gold/30 bg-background py-2 shadow-xl">
            <p className="truncate px-4 pb-2 text-xs text-muted-foreground">{state.user.email}</p>
            <Link href="/account" role="menuitem" className="flex items-center gap-3 px-4 py-2.5 text-sm hover:bg-white/5 hover:text-gold"><Settings className="h-4 w-4 text-gold" aria-hidden /> My account</Link>
            <button type="button" role="menuitem" onClick={() => { setOpen(false); signOut(); }} className="flex w-full items-center gap-3 border-t border-border px-4 py-2.5 text-left text-sm hover:bg-white/5 hover:text-gold"><LogOut className="h-4 w-4 text-gold" aria-hidden /> Sign out</button>
          </div>
        )}
      </div>
    );
  }
  return (
    <div className="hidden items-center gap-4 sm:flex" data-testid="account-actions">
      <Link href={signInHref(back)} className="font-display text-xs uppercase tracking-[0.12em] text-foreground/90 hover:text-gold">Sign in</Link>
      <Link href={createAccountHref(back)} className="btn-steel btn-sm">Create account</Link>
    </div>
  );
}

export function MobileAccount({ onGo }: { onGo: () => void }) {
  const { state, signOut } = useAuth();
  const pathname = usePathname() ?? "/";
  if (state.status === "loading") return null;
  const cls = "block border-b border-border/60 py-3 font-display uppercase tracking-wider hover:text-gold";
  if (state.status === "user") return (
    <>
      <Link href="/account" onClick={onGo} className={cls}>My account</Link>
      <button type="button" onClick={() => { onGo(); signOut(); }} className={`${cls} w-full text-left`}>Sign out</button>
    </>
  );
  return (
    <>
      <Link href={signInHref(authPage(pathname) ? "/" : pathname)} onClick={onGo} className={cls}>Sign in</Link>
      <Link href={createAccountHref(authPage(pathname) ? "/" : pathname)} onClick={onGo} className={cls}>Create account</Link>
    </>
  );
}
