import Link from "next/link";
import { PageHero, SecHead } from "@/components/Blocks";
import { Chip, Icon, Tile } from "@/components/Icons";
import { legacyPages } from "@/content/legacy";
import { getOriginal, tc, excerpt, type Block } from "@/lib/original";

// Original teko.com.pk "Services" page, verbatim. Its sub-pages live at /services/[slug].
export const metadata = { title: "Services", description: "Process engineering, maintenance, advanced training, diagnosis and remote support, software and hardware upgrades, and digital services." };

const SECTIONS = ["PROCESS ENGINEERING", "MAINTENANCE", "ADVANCED TRAINING", "DIAGNOSIS AND REMOTE SUPPORT", "UPGRADING OF SOFTWARE-HARDWARE", "DIGITAL SERVICES"];
type Item = { name: string; body: Block[] };
type Section = { title: string; intro: Block[]; items: Item[] };

function parse(): Section[] {
  const blocks = getOriginal("services").blocks;
  const stop = blocks.findIndex((b) => b.t === "p" && b.x.startsWith("Technical Supports Forging"));
  const out: Section[] = [];
  for (const b of blocks.slice(1, stop < 0 ? undefined : stop)) {
    if (b.t === "h" && SECTIONS.includes(b.x)) { out.push({ title: b.x, intro: [], items: [] }); continue; }
    const s = out[out.length - 1];
    if (b.t === "h") s.items.push({ name: b.x, body: [] });
    else if (s.items.length) s.items[s.items.length - 1].body.push(b);
    else s.intro.push(b);
  }
  return out;
}

const icons = ["gear", "wrench", "users", "chat", "cpu", "layers"];

export default function Services() {
  const sections = parse();
  return (
    <>
      <PageHero tone="warm" crumbs={[{ label: "Services" }]} title={<>Teko <Chip name="wrench" tone="red" r={-5} /> <span className="accent">Services</span></>} />
      <nav className="wrap subnav" aria-label="Service areas" style={{ marginTop: 8 }}><div className="row">{sections.map((s) => <a key={s.title} href={`#${s.title.toLowerCase().replace(/[^a-z]+/g, "-")}`}>{tc(s.title)}</a>)}<a href="#more">Technical services</a></div></nav>
      {sections.map((s, si) => (
        <section key={s.title} id={s.title.toLowerCase().replace(/[^a-z]+/g, "-")} className="sec wrap" style={{ paddingTop: si === 0 ? 40 : undefined, scrollMarginTop: 150, ...(si % 2 ? { background: "var(--bg-soft)", maxWidth: "none" } : {}) }}>
          <div className={si % 2 ? "wrap" : undefined} style={si % 2 ? { padding: 0 } : undefined}>
            <SecHead eyebrow={String(si + 1).padStart(2, "0")} title={<>{tc(s.title)}</>} aside={s.intro.map((b) => (b.t === "p" ? b.x : "")).join(" ") || undefined} />
            <div className="cards-3">
              {s.items.map((it, i) => (
                <div className="card" key={it.name}>
                  <Tile name={icons[si]} tone={i === 0 ? "red" : "soft"} />
                  <h3 style={{ marginTop: 8 }}>{tc(it.name)}</h3>
                  {it.body.map((b, j) => (b.t === "ul" ? <ul key={j} style={{ margin: 0, paddingLeft: 18 }}>{b.items.map((x) => <li key={x}>{x}</li>)}</ul> : <p key={j}>{b.t === "p" ? b.x : ""}</p>))}
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}
      <section className="sec wrap" id="more" style={{ scrollMarginTop: 150 }} aria-labelledby="more-title">
        <SecHead eyebrow="More" id="more-title" title={<>Technical <span className="accent">services</span></>} />
        <div className="cards-3">
          {legacyPages.services.map((p, i) => {
            const o = getOriginal(p.src);
            return (
              <Link className="card" key={p.slug} href={`/services/${p.slug}`}>
                <Tile name={["wrench", "check", "gear", "factory", "truck"][i]} tone={["red", "soft", "sky", "ink", "soft"][i]} />
                <h3 style={{ marginTop: 8 }}>{tc(o.title)}</h3>
                <p>{excerpt(o)}</p>
                <span className="quote-link" style={{ marginTop: "auto" }}>Read more <span style={{ width: 14 }}><Icon name="arrow" /></span></span>
              </Link>
            );
          })}
        </div>
      </section>
    </>
  );
}
