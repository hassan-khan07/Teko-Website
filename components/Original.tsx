import Link from "next/link";
import type { ReactNode } from "react";
import { getOriginal, tc, type Block, type OrigPage } from "@/lib/original";
import { PageHero } from "./Blocks";
import { Visual } from "./Visual";
import { Icon, Tile } from "./Icons";

type Node = { k: "h2" | "h3" | "sub" | "p" | "label"; x: string } | { k: "ul"; items: string[] } | { k: "chips"; items: string[] };

const isShort = (b: Block) => b.t === "p" && b.x.length <= 80 && !/[.:;!?]$/.test(b.x);

/** Turn the old page's flat block list into display nodes. Text is never changed, only grouped. */
export function toNodes(blocks: Block[]): Node[] {
  const out: Node[] = [];
  for (let i = 0; i < blocks.length; i++) {
    const b = blocks[i];
    if (b.t === "ul") { out.push({ k: "ul", items: b.items }); continue; }
    if (b.t === "h") { out.push({ k: b.l <= 2 ? "h2" : b.l === 3 ? "h3" : "sub", x: b.x }); continue; }
    if (isShort(b)) {
      let j = i;
      while (j < blocks.length && isShort(blocks[j])) j++;
      if (j - i >= 3) { out.push({ k: "chips", items: blocks.slice(i, j).map((x) => (x as { x: string }).x) }); i = j - 1; continue; }
      out.push({ k: b.x.length < 60 ? "label" : "p", x: b.x });
      continue;
    }
    out.push({ k: b.x.endsWith(":") && b.x.length < 90 ? "label" : "p", x: b.x });
  }
  return out;
}

export function splitHead(p: OrigPage, title?: string) {
  const blocks = [...p.blocks];
  const want = (title ?? p.title).toLowerCase();
  if (blocks[0] && blocks[0].t !== "ul" && blocks[0].x.toLowerCase() === want) blocks.shift();
  else if (blocks[0] && blocks[0].t === "h" && blocks[0].x.toLowerCase() === p.title.toLowerCase()) blocks.shift();
  let lead: string | undefined;
  if (blocks[0] && blocks[0].t === "h" && blocks[0].l >= 4) lead = (blocks.shift() as { x: string }).x;
  return { blocks, lead };
}

export function OriginalBody({ blocks }: { blocks: Block[] }) {
  const nodes = toNodes(blocks);
  return (
    <div className="orig">
      {nodes.map((n, i) => {
        switch (n.k) {
          case "h2": return <h2 key={i}>{tc(n.x)}</h2>;
          case "h3": return <h3 key={i}>{tc(n.x)}</h3>;
          case "sub": return <p key={i} className="orig-sub">{n.x}</p>;
          case "label": return <p key={i} className="orig-label">{tc(n.x)}</p>;
          case "ul": return <ul key={i}>{n.items.map((t) => <li key={t}>{t}</li>)}</ul>;
          case "chips": return <ul key={i} className="orig-chips">{n.items.map((t, j) => <li key={t + j}>{tc(t)}</li>)}</ul>;
          default: return <p key={i}>{n.x}</p>;
        }
      })}
    </div>
  );
}

export function OriginalPage({ src, crumbs, title, tone = "", related, relatedTitle, quote, children, chip = "doc", photo }: {
  src: string; crumbs: { href?: string; label: string }[]; title?: string; tone?: string;
  related?: { href: string; label: string }[]; relatedTitle?: string; quote?: string; children?: ReactNode; chip?: string; photo?: string;
}) {
  const p = getOriginal(src);
  const { blocks, lead } = splitHead(p, title);
  const t = tc(title ?? p.title);
  const words = t.split(" ");
  const head = words.length > 1 ? <>{words.slice(0, -1).join(" ")} <span className="accent">{words[words.length - 1]}</span></> : <span className="accent">{t}</span>;
  return (
    <>
      <PageHero tone={tone} crumbs={[...crumbs, { label: t }]} title={head} lead={lead} />
      <section className="sec wrap" style={{ paddingTop: 32 }}>
        <div className="orig-grid">
          <article>
            {photo ? <PhotoIf name={photo} alt={t} /> : null}
            <OriginalBody blocks={blocks} />
            {children}
          </article>
          <aside className="orig-aside" aria-label="Related">
            <div className="card" style={{ background: "var(--ink)", color: "#fff", borderColor: "var(--ink)" }}>
              <Tile name={chip} tone="red" />
              <h3 style={{ marginTop: 8 }}>{t}</h3>
              <Link className="btn btn-primary btn-sm" style={{ alignSelf: "flex-start" }} href={`/contact?item=${encodeURIComponent(quote ?? t)}`}>Contact us <span className="arr" style={{ width: 14 }}><Icon name="arrow" /></span></Link>
            </div>
            {related && related.length ? (
              <nav className="card" aria-label={relatedTitle ?? "More"}>
                <p className="eyebrow">{relatedTitle ?? "More"}</p>
                <ul className="orig-links">{related.map((r) => <li key={r.href}><Link href={r.href}>{r.label}<span style={{ width: 14 }}><Icon name="arrow" /></span></Link></li>)}</ul>
              </nav>
            ) : null}
          </aside>
        </div>
      </section>
    </>
  );
}

import { existsSync } from "fs";
import { join } from "path";
function PhotoIf({ name, alt }: { name: string; alt: string }) {
  if (!existsSync(join(process.cwd(), "public", "images", `${name}.jpg`))) return null;
  return <div className="orig-photo"><Visual kind="lab" photo={name} alt={alt} /></div>;
}
