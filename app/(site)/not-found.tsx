import Link from "next/link";
export default function NotFound() {
  return (
    <section className="art-fallback relative isolate border-b border-gold/30"><div className="art-grid absolute inset-0 -z-10" aria-hidden />
      <div className="container-page flex flex-col items-center py-28 text-center"><p className="eyebrow">404</p><h1 className="text-5xl font-semibold sm:text-6xl">Lost in the shadows</h1><p className="mt-4 text-lg text-foreground/85">That page does not exist.</p><Link href="/" className="btn-gold mt-8">Return home</Link></div>
    </section>
  );
}
