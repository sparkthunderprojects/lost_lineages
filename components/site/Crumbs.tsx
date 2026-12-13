import Link from "next/link";
import { JsonLd } from "./JsonLd";
import { abs } from "@/lib/site";
export function Crumbs({ trail }: { trail: { name: string; href: string }[] }) {
  const all = [{ name: "Home", href: "/" }, ...trail];
  return (
    <>
      <nav className="crumbs" aria-label="Breadcrumb">
        {all.map((c, i) => i < all.length - 1 ? <span key={c.href}><Link href={c.href}>{c.name}</Link><i aria-hidden>/</i></span> : <span key={c.href} aria-current="page">{c.name}</span>)}
      </nav>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: all.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: abs(c.href) })) }} />
    </>
  );
}
