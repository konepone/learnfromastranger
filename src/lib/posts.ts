import { getCollection, type CollectionEntry } from "astro:content";

type Kind = "episodes" | "pantry";

export async function sorted<K extends Kind>(kind: K): Promise<CollectionEntry<K>[]> {
  const items = await getCollection(kind);
  return items.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

/** Titelbild oder erstes Bild im Text */
export function thumb(entry: { data: { cover?: string }; body?: string }): string | undefined {
  if (entry.data.cover) return entry.data.cover;
  return entry.body?.match(/!\[[^\]]*\]\(([^)]+)\)/)?.[1];
}

/** Erster Textabsatz ohne Bilder und Links-Markup */
export function excerpt(body = "", max = 220): string {
  const para = body
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .find((p) => p && !p.startsWith("!") && !p.startsWith("#") && p.length > 60) ?? "";
  const text = para.replace(/!\[[^\]]*\]\([^)]*\)/g, "").replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/[*_]/g, "");
  return text.length > max ? text.slice(0, max).replace(/\s+\S*$/, "") + " …" : text;
}

export function spotifyEmbed(url: string): string {
  const id = url.split("/episode/")[1]?.split("?")[0];
  return `https://open.spotify.com/embed/episode/${id}`;
}

export const fmtDate = (d: Date) =>
  d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
