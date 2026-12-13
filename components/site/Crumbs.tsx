import Link from "next/link";
import { JsonLd } from "./JsonLd";
import { abs } from "@/lib/site";
export function Crumbs({ trail }: { trail: { name: string; href: string }[] }) {
  const all = [{ name: "Home", href: "/" }, ...trail];
  return (
    <>
      <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap gap-1.5 font-display text-xs uppercase tracking-[0.2em] text-white/60">
        {all.map((c, i) => i < all.length - 1 ? <span key={c.href}><Link href={c.href} className="hover:text-gold">{c.name}</Link><i aria-hidden className="ml-1.5 not-italic opacity-50">/</i></span> : <span key={c.href} aria-current="page" className="text-gold">{c.name}</span>)}
      </nav>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: all.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: abs(c.href) })) }} />
    </>
  );
}
