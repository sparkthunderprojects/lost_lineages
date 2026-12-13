"use client";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Loader2 } from "lucide-react";
import { getSupabase } from "@/lib/auth/client";
import { SIGNIN_MESSAGE, oauthErrorFromUrl, safeReturn, signInHref } from "@/lib/auth/redirect";

/** Where the My Sparkthunder popup lands: saves the session, tells the page that opened it, and closes. */
export default function PopupComplete() {
  const router = useRouter();
  const sp = useSearchParams();
  const [failed, setFailed] = useState(false);
  const done = useRef(false);
  useEffect(() => {
    const ret = safeReturn(sp.get("returnUrl"));
    const sb = getSupabase();
    const finish = (ok: boolean) => {
      if (done.current) return;
      done.current = true;
      const opener = window.opener as Window | null;
      if (opener && !opener.closed) {
        try { opener.postMessage({ type: SIGNIN_MESSAGE, ok }, window.location.origin); } catch { /* ignore */ }
        window.close();
        setTimeout(() => { if (ok) router.replace(ret); else setFailed(true); }, 600);
      } else if (ok) router.replace(ret); else setFailed(true);
    };
    if (oauthErrorFromUrl(window.location.search, window.location.hash)) return finish(false);
    const timer = setTimeout(() => finish(false), 15000);
    sb.auth.getSession().then(({ data }) => { if (data.session) { clearTimeout(timer); finish(true); } });
    const { data: sub } = sb.auth.onAuthStateChange((_e, s) => { if (s) { clearTimeout(timer); finish(true); } });
    return () => { clearTimeout(timer); sub.subscription.unsubscribe(); };
  }, [router, sp]);
  const ret = safeReturn(sp.get("returnUrl"));
  return (
    <div className="grid min-h-[60vh] place-items-center px-5 text-center" role="status">
      {failed ? (
        <div><p className="text-lg">We could not finish signing you in.</p><Link href={signInHref(ret)} className="btn-steel mt-5 inline-flex">Back to sign in</Link></div>
      ) : (
        <p className="flex items-center gap-2 text-muted-foreground"><Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Finishing sign-in…</p>
      )}
    </div>
  );
}
