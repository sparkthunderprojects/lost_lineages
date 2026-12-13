/** Only ever send people back to a page on this site. */
export function safeReturn(raw: string | null | undefined, fallback = "/"): string {
  if (!raw) return fallback;
  let v = raw.trim();
  try {
    if (/^https?:\/\//i.test(v)) {
      const u = new URL(v);
      if (typeof window === "undefined" || u.origin !== window.location.origin) return fallback;
      v = `${u.pathname}${u.search}${u.hash}`;
    }
  } catch { return fallback; }
  if (!v.startsWith("/") || v.startsWith("//") || v.startsWith("/\\")) return fallback;
  if (/^\/(sign-in|create-account|forgot-password)(\/|\?|#|$)/.test(v)) return fallback;
  return v;
}
export const signInHref = (ret?: string) => (ret && ret !== "/" ? `/sign-in?returnUrl=${encodeURIComponent(ret)}` : "/sign-in");
export const createAccountHref = (ret?: string) => (ret && ret !== "/" ? `/create-account?returnUrl=${encodeURIComponent(ret)}` : "/create-account");

/* My Sparkthunder popup. The window name must match what mysparkthunder.com expects. */
export const SIGNIN_POPUP_NAME = "sparkthunder-signin";
export const SIGNIN_MESSAGE = "sparkthunder-signin";
export const popupCompleteUrl = (origin: string, ret: string) => `${origin}/sign-in/popup-complete${ret && ret !== "/" ? `?returnUrl=${encodeURIComponent(ret)}` : ""}`;
export function popupFeatures(win: { screenX: number; screenY: number; outerWidth: number; outerHeight: number }, width = 480, height = 700): string {
  const w = Math.min(width, Math.max(320, win.outerWidth));
  const h = Math.min(height, Math.max(420, win.outerHeight));
  const left = Math.max(0, Math.round(win.screenX + (win.outerWidth - w) / 2));
  const top = Math.max(0, Math.round(win.screenY + (win.outerHeight - h) / 2));
  return `popup=yes,width=${w},height=${h},left=${left},top=${top}`;
}
export function parseSignInMessage(data: unknown): { ok: boolean } | null {
  if (!data || typeof data !== "object") return null;
  const d = data as Record<string, unknown>;
  return d.type === SIGNIN_MESSAGE && typeof d.ok === "boolean" ? { ok: d.ok } : null;
}
export function oauthErrorFromUrl(search: string, hash: string): string | null {
  const q = new URLSearchParams(search.replace(/^\?/, ""));
  const h = new URLSearchParams(hash.replace(/^#/, ""));
  return q.get("error_description") || h.get("error_description") || q.get("error") || h.get("error") || null;
}
