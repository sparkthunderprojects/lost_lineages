"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, LogOut, Settings, Swords } from "lucide-react";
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
  if (state.status === "loading") return <div className="hidden w-48 xl:block" aria-hidden />;
  if (state.status === "user") {
    const label = displayName(state.user);
    return (
      <div ref={box} className="relative hidden xl:block">
        <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-haspopup="menu" data-testid="account-button" className="steel plate-right flex h-full items-center gap-3 pl-9 pr-4 font-display text-xs uppercase tracking-[0.12em] text-foreground/90 hover:text-gold 2xl:pl-12 2xl:pr-6 2xl:text-sm">
          <span aria-hidden className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-b from-gold to-gold-deep text-base font-semibold text-primary-foreground">{label.charAt(0).toUpperCase()}</span>
          <span className="max-w-[8rem] truncate">{label}</span>
          <ChevronDown className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden />
        </button>
        {open && (
          <div role="menu" className="absolute right-0 top-full z-50 w-64 border border-gold/30 bg-background py-2 shadow-xl">
            <p className="truncate px-4 pb-2 text-xs text-muted-foreground">{state.user.email}</p>
            <Link href="/account" role="menuitem" className="flex items-center gap-3 px-4 py-2.5 text-sm hover:bg-white/5 hover:text-gold"><Settings className="h-4 w-4 text-gold" aria-hidden /> My account</Link>
            <Link href="/table" role="menuitem" className="flex items-center gap-3 px-4 py-2.5 text-sm hover:bg-white/5 hover:text-gold"><Swords className="h-4 w-4 text-gold" aria-hidden /> Play the table</Link>
            <button type="button" role="menuitem" onClick={() => { setOpen(false); signOut(); }} className="flex w-full items-center gap-3 border-t border-border px-4 py-2.5 text-left text-sm hover:bg-white/5 hover:text-gold"><LogOut className="h-4 w-4 text-gold" aria-hidden /> Sign out</button>
          </div>
        )}
      </div>
    );
  }
  return (
    <div className="steel plate-right hidden items-center gap-3 pl-9 pr-4 xl:flex 2xl:gap-5 2xl:pl-12 2xl:pr-10" data-testid="account-actions">
      <Link href={signInHref(back)} className="font-display text-xs uppercase tracking-[0.12em] text-foreground/90 hover:text-gold 2xl:text-sm 2xl:tracking-[0.15em]">Sign in</Link>
      <Link href={createAccountHref(back)} className="btn-gold !px-3 !py-2 !text-xs !tracking-wide 2xl:!px-5 2xl:!text-sm 2xl:!tracking-wider">Create account</Link>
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
  const r = authPage(pathname) ? "/" : pathname;
  return (
    <div className="mt-4 grid grid-cols-2 gap-3 border-t border-border pt-4" data-testid="account-mobile">
      <Link href={signInHref(r)} onClick={onGo} className="btn-steel btn-sm">Sign in</Link>
      <Link href={createAccountHref(r)} onClick={onGo} className="btn-gold btn-sm">Create account</Link>
    </div>
  );
}
