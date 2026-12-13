"use client";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { CheckCircle2, Eye, EyeOff, Loader2, Mail, Layers, Users, Swords } from "lucide-react";
import { getSupabase, errText } from "@/lib/auth/client";
import { MIN_AGE, MY_SPARKTHUNDER_LOGO, MY_SPARKTHUNDER_PROVIDER, SITE_KEY } from "@/lib/auth/config";
import { useAuth, useGoogleEnabled } from "@/lib/auth/use-auth";
import { createAccountHref, safeReturn, signInHref, SIGNIN_POPUP_NAME, parseSignInMessage, popupCompleteUrl, popupFeatures } from "@/lib/auth/redirect";
import { Wordmark } from "@/components/site/Wordmark";
import { Notice } from "./Notice";

export type AuthMode = "sign-in" | "create" | "forgot";
const COPY: Record<AuthMode, { h1: string; sub: string; cta: string }> = {
  "sign-in": { h1: "Sign in", sub: "Welcome back. Use your Sparkthunder ID or your email.", cta: "Sign in" },
  create: { h1: "Create account", sub: "One Sparkthunder ID for Lost Lineages and the rest of the Knightverge.", cta: "Create account" },
  forgot: { h1: "Reset your password", sub: "Enter your email and we will send a link to choose a new one.", cta: "Send reset link" },
};
const PERKS = [
  { icon: Layers, title: "Keep your decks", text: "Save the Houses and decks you like to play." },
  { icon: Users, title: "Play with friends", text: "Online tables are planned. Your account will be ready for them." },
  { icon: Swords, title: "One ID everywhere", text: "The same sign-in works on Knightverge Legacy and other Sparkthunder sites." },
];

export default function AuthPage({ mode }: { mode: AuthMode }) {
  const router = useRouter();
  const sp = useSearchParams();
  const [ret, setRet] = useState("/");
  const { state } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [show, setShow] = useState(false);
  const [age, setAge] = useState(false);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ kind: "error" | "success"; text: string } | null>(null);
  const [sent, setSent] = useState<"confirm" | "reset" | null>(null);
  const [popupOpen, setPopupOpen] = useState(false);
  const google = useGoogleEnabled();
  const stopWatching = useRef<(() => void) | null>(null);
  const copy = COPY[mode];

  useEffect(() => { setRet(safeReturn(sp.get("returnUrl"))); }, [sp]);
  useEffect(() => { if (mode !== "forgot" && state.status === "user") router.replace(ret); }, [state.status, mode, ret, router]);
  useEffect(() => () => stopWatching.current?.(), []);
  const origin = () => window.location.origin;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const sb = getSupabase();
    setMsg(null);
    if (mode === "create" && !age) return setMsg({ kind: "error", text: `Please confirm you are at least ${MIN_AGE} years old.` });
    if (mode === "create" && password.length < 8) return setMsg({ kind: "error", text: "Choose a password of at least 8 characters." });
    setBusy(true);
    try {
      if (mode === "sign-in") {
        const { error } = await sb.auth.signInWithPassword({ email: email.trim(), password });
        if (error) throw error;
        router.replace(ret);
      } else if (mode === "create") {
        const { data, error } = await sb.auth.signUp({ email: email.trim(), password, options: { emailRedirectTo: `${origin()}${ret}`, data: { site: SITE_KEY, ...(name.trim() ? { display_name: name.trim() } : {}) } } });
        if (error) throw error;
        if (data.session) router.replace(ret); else setSent("confirm");
      } else {
        const { error } = await sb.auth.resetPasswordForEmail(email.trim(), { redirectTo: `${origin()}/sign-in` });
        if (error) throw error;
        setSent("reset");
      }
    } catch (err) {
      const t = errText(err);
      setMsg({ kind: "error", text: /invalid login/i.test(t) ? "That email and password do not match." : /already registered/i.test(t) ? "That email already has an account. Try signing in." : t });
    } finally { setBusy(false); }
  };

  const oauth = async (provider: string) => {
    setMsg(null);
    const { error } = await getSupabase().auth.signInWithOAuth({ provider: provider as "google", options: { redirectTo: `${origin()}${ret}` } });
    if (error) setMsg({ kind: "error", text: errText(error) });
  };

  const oauthPopup = async (provider: string) => {
    const sb = getSupabase();
    setMsg(null);
    const popup = window.open("about:blank", SIGNIN_POPUP_NAME, popupFeatures(window));
    if (!popup) return oauth(provider);
    const { data, error } = await sb.auth.signInWithOAuth({ provider: provider as "google", options: { redirectTo: popupCompleteUrl(origin(), ret), skipBrowserRedirect: true } });
    if (error || !data?.url) { popup.close(); setMsg({ kind: "error", text: error ? errText(error) : "The sign-in window did not finish." }); return; }
    popup.location.href = data.url;
    setPopupOpen(true);
    stopWatching.current?.();
    const stop = () => { window.removeEventListener("message", onMessage); clearInterval(poll); stopWatching.current = null; setPopupOpen(false); };
    const onMessage = (ev: MessageEvent) => {
      if (ev.origin !== window.location.origin) return;
      const m = parseSignInMessage(ev.data);
      if (!m) return;
      stop();
      if (m.ok) window.location.assign(ret); else setMsg({ kind: "error", text: "The sign-in window did not finish." });
    };
    const poll = setInterval(() => { if (popup.closed) setTimeout(stop, 800); }, 500);
    window.addEventListener("message", onMessage);
    stopWatching.current = stop;
  };

  const link = "text-gold hover:underline";
  return (
    <div className="relative isolate min-h-[calc(100vh-68px)] overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[hsl(216_30%_7%)] to-[hsl(216_30%_5%)]" aria-hidden />
      <div className="container-page grid items-start gap-12 py-12 lg:grid-cols-[minmax(0,26rem)_minmax(0,1fr)] lg:gap-20 lg:py-20">
        <div className="frame frame-gold-edge p-7 sm:p-9" data-testid={`auth-${mode}`}>
          <div className="flex justify-center"><Wordmark size="lg" /></div>
          {sent ? (
            <div className="mt-8 text-center" role="status">
              <CheckCircle2 className="mx-auto h-10 w-10 text-gold" aria-hidden />
              <h1 className="mt-4 text-3xl font-semibold">Check your email</h1>
              <p className="mt-3 text-muted-foreground">
                {sent === "confirm" ? <>We sent a confirmation link to <strong className="text-foreground">{email}</strong>. Open it to finish creating your account.</> : <>If an account exists for <strong className="text-foreground">{email}</strong>, a reset link is on its way.</>}
              </p>
              <Link href={signInHref(ret)} className="btn-steel mt-6 w-full">Back to sign in</Link>
            </div>
          ) : (
            <>
              <h1 className="mt-7 text-center text-4xl font-semibold">{copy.h1}</h1>
              <p className="mt-2 text-center text-sm text-muted-foreground">{copy.sub}</p>
              {mode !== "forgot" && (
                <>
                  <div className="mt-7 space-y-3">
                    <button type="button" disabled={!MY_SPARKTHUNDER_PROVIDER || popupOpen} onClick={() => MY_SPARKTHUNDER_PROVIDER && oauthPopup(MY_SPARKTHUNDER_PROVIDER)} data-testid="my-sparkthunder"
                      aria-label={`${mode === "create" ? "Sign up" : "Sign in"} with My Sparkthunder`}
                      className="steel relative flex w-full flex-col items-center justify-center gap-1 rounded-[4px] border border-gold/40 px-5 py-3 transition-colors hover:border-gold disabled:cursor-not-allowed disabled:opacity-70">
                      <span className="font-display text-[0.7rem] uppercase tracking-[0.25em] text-white/70">{mode === "create" ? "Sign up with" : "Sign in with"}</span>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={MY_SPARKTHUNDER_LOGO} alt="My Sparkthunder" width={407} height={93} className="h-11 w-auto" />
                    </button>
                    {popupOpen && <Notice>Finish signing in in the pop-up window.</Notice>}
                    <p className="text-center text-xs leading-relaxed text-muted-foreground">My Sparkthunder is the one account for every Sparkthunder game and site.</p>
                    {google && <button type="button" className="btn-steel w-full" onClick={() => oauth("google")}>{mode === "create" ? "Sign up with Google" : "Continue with Google"}</button>}
                  </div>
                  <div className="my-6 flex items-center gap-4 text-xs uppercase tracking-widest text-muted-foreground"><span className="h-px flex-1 bg-border" />or with email<span className="h-px flex-1 bg-border" /></div>
                </>
              )}
              <form onSubmit={submit} className={`space-y-4 ${mode === "forgot" ? "mt-7" : ""}`}>
                {mode === "create" && (
                  <div>
                    <label htmlFor="a-name" className="mb-1.5 block text-sm font-semibold">Display name <span className="font-normal text-muted-foreground">(optional)</span></label>
                    <input id="a-name" className="field" autoComplete="nickname" maxLength={40} value={name} onChange={(e) => setName(e.target.value)} />
                  </div>
                )}
                <div>
                  <label htmlFor="a-email" className="mb-1.5 block text-sm font-semibold">Email</label>
                  <input id="a-email" type="email" required autoComplete="email" className="field" value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>
                {mode !== "forgot" && (
                  <div>
                    <div className="mb-1.5 flex items-baseline justify-between"><label htmlFor="a-pass" className="text-sm font-semibold">Password</label>
                      {mode === "sign-in" && <Link href="/forgot-password" className={`text-xs ${link}`}>Forgot password?</Link>}</div>
                    <div className="relative">
                      <input id="a-pass" type={show ? "text" : "password"} required minLength={mode === "create" ? 8 : 1} autoComplete={mode === "sign-in" ? "current-password" : "new-password"} className="field !pr-11" value={password} onChange={(e) => setPassword(e.target.value)} />
                      <button type="button" onClick={() => setShow(!show)} aria-label={show ? "Hide password" : "Show password"} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-gold">{show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}</button>
                    </div>
                    {mode === "create" && <p className="mt-1 text-xs text-muted-foreground">At least 8 characters.</p>}
                  </div>
                )}
                {mode === "create" && (
                  <label className="flex items-start gap-3 text-sm text-muted-foreground">
                    <input type="checkbox" checked={age} onChange={(e) => setAge(e.target.checked)} className="mt-1 h-4 w-4 accent-[hsl(var(--gold))]" />
                    <span>I am at least {MIN_AGE} years old.</span>
                  </label>
                )}
                {msg && <Notice kind={msg.kind}>{msg.text}</Notice>}
                <button type="submit" disabled={busy} className="btn-gold w-full">{busy ? <Loader2 className="h-4 w-4 animate-spin" /> : mode === "forgot" ? <Mail className="h-4 w-4" /> : null} {copy.cta}</button>
              </form>
              <p className="mt-5 text-center text-sm text-muted-foreground">
                {mode === "create" ? <>Already have an account? <Link href={signInHref(ret)} className={link}>Sign in</Link></>
                  : mode === "sign-in" ? <>New here? <Link href={createAccountHref(ret)} className={link}>Create an account</Link></>
                  : <>Remembered it? <Link href={signInHref(ret)} className={link}>Sign in</Link></>}
              </p>
            </>
          )}
        </div>
        <aside className="hidden lg:block lg:pt-16" aria-label="What you get with an account">
          <p className="eyebrow">Sparkthunder ID</p>
          <h2 className="text-5xl font-semibold leading-tight">Your whole table on one account</h2>
          <ul className="mt-8 space-y-6">
            {PERKS.map((p) => (
              <li key={p.title} className="flex gap-4">
                <p.icon className="mt-1 h-7 w-7 shrink-0 text-gold" aria-hidden />
                <div><h3 className="text-2xl font-semibold">{p.title}</h3><p className="mt-1 text-muted-foreground">{p.text}</p></div>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-sm text-muted-foreground">Reading the rules and using the pass-and-play table never needs an account.</p>
        </aside>
      </div>
    </div>
  );
}
