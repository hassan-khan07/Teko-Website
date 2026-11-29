import data from "@/content/original.json";

export type Block = { t: "h"; l: number; x: string } | { t: "p"; x: string } | { t: "ul"; items: string[] };
export type OrigPage = { title: string; blocks: Block[] };
const pages = data as unknown as Record<string, OrigPage>;

export function getOriginal(slug: string): OrigPage {
  const p = pages[slug];
  if (!p) throw new Error(`No original content for ${slug}`);
  return { title: p.title.trim(), blocks: p.blocks.map((b) => (b.t === "ul" ? { ...b, items: b.items.map((i) => i.trim()) } : { ...b, x: b.x.trim() })) as Block[] };
}

const KEEP = new Set(["R&D", "CNC", "EMI", "RF", "RFI", "IOT", "PET", "CT", "MRI", "UAV", "ISO", "AISI", "HSLA", "ABS", "LED", "AC", "DC", "PLC", "UK", "USA", "CSSD", "C4I"]);
const SMALL = new Set(["and", "of", "the", "for", "in", "to", "a", "on", "with", "&"]);
/** Display ALL-CAPS headings in title case; mixed-case text is returned unchanged. */
export function tc(s: string): string {
  if (s !== s.toUpperCase() || !/[A-Z]{3}/.test(s)) return s;
  return s.split(/(\s+)/).map((w, i) => {
    if (/^\s+$/.test(w)) return w;
    const bare = w.replace(/[^A-Z0-9&]/g, "");
    if (KEEP.has(bare)) return w.replace("IOT", "IoT");
    const low = w.toLowerCase();
    if (i > 0 && SMALL.has(low)) return low;
    return low.replace(/(^|[-/(])([a-z])/g, (_m, a, b) => a + b.toUpperCase());
  }).join("");
}

export function plainText(p: OrigPage): string[] {
  return p.blocks.flatMap((b) => (b.t === "ul" ? b.items : [b.x]));
}

/** First real paragraph (used for card excerpts). */
export function excerpt(p: OrigPage, max = 170): string {
  const para = p.blocks.find((b) => b.t === "p" && b.x.length > 60) as { x: string } | undefined;
  const t = para ? para.x : "";
  return t.length > max ? t.slice(0, t.lastIndexOf(" ", max)) + "…" : t;
}
