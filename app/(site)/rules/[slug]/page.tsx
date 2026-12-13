import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { RULES } from "@/lib/rules";
import { Crumbs } from "@/components/site/Crumbs";

export const dynamicParams = false;
export function generateStaticParams() { return RULES.map((r) => ({ slug: r.id })); }
type P = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params; const r = RULES.find((x) => x.id === slug); if (!r) return {};
  return { title: `${r.title}: rules`, description: r.body[0].slice(0, 155), alternates: { canonical: `/rules/${r.id}` } };
}

export default async function RulePage({ params }: P) {
  const { slug } = await params; const i = RULES.findIndex((x) => x.id === slug); if (i < 0) notFound();
  const r = RULES[i], prev = RULES[i - 1], next = RULES[i + 1];
  return (
    <div className="wrap page">
      <Crumbs trail={[{ name: "Rules", href: "/rules" }, { name: r.title, href: `/rules/${r.id}` }]} />
      <h1 className="h1">{r.title}</h1>
      <div className="prose narrow">{r.body.map((p, k) => <p key={k}>{p}</p>)}</div>
      <nav className="pn" aria-label="Rules navigation">
        {prev ? <Link href={`/rules/${prev.id}`}>← {prev.title}</Link> : <span />}
        {next ? <Link href={`/rules/${next.id}`}>{next.title} →</Link> : <span />}
      </nav>
    </div>
  );
}
