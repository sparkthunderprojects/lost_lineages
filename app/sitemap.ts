import type { MetadataRoute } from "next";
import { DECKS, HOUSES } from "@/lib/data";
import { RULES } from "@/lib/rules";
import { abs } from "@/lib/site";
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/houses", "/cards", "/how-to-play", "/game-types", "/rules", "/table",
    ...HOUSES.map((h) => `/houses/${h.id}`), ...DECKS.map((d) => `/cards/${d.id}`), ...RULES.map((r) => `/rules/${r.id}`)];
  return paths.map((p) => ({ url: abs(p), changeFrequency: "weekly" as const, priority: p === "/" ? 1 : p.split("/").length > 2 ? 0.5 : 0.8 }));
}
