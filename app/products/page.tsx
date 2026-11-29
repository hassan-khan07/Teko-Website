import Link from "next/link";
import { sectors } from "@/content/sectors";
import { catalogue } from "@/content/catalogue";
import { legacyPathBySrc } from "@/content/legacy";
import { company } from "@/content/company";
import { PageHero, QuoteLink, SecHead } from "@/components/Blocks";
import { Chip, Icon, Tile } from "@/components/Icons";

export const metadata = { title: "Products", description: "Teko's full product catalogue: sector product groups, high-grade materials and an extended catalogue of industrial categories, each with a quote path." };
const tileTone: Record<string, string> = { sky: "sky", red: "red", paper: "teal", ink: "ink" };

export default function Products() {
  const total = catalogue.reduce((n, c) => n + c.items.length, 0);
  return (
    <>
      <PageHero crumbs={[{ label: "Products" }]} title={<>Teko <Chip name="globe" tone="sky" r={-5} /> <span className="accent">Products</span></>} lead={company.intro}>
        <div className="hero-ctas" style={{ justifyContent: "flex-start", marginTop: 28 }}>
          <Link className="btn btn-primary" href="/contact">Contact us <span className="arr" style={{ width: 16 }}><Icon name="arrow" /></span></Link>
          <a className="btn btn-ghost" href="#catalogue">Extended catalogue</a>
        </div>
      </PageHero>

      <nav className="wrap subnav" aria-label="Product sections" style={{ marginTop: 8 }}>
        <div className="row">
          {sectors.map((s) => <a key={s.slug} href={`#${s.slug}`}>{s.short}</a>)}
          <a href="#materials">Steel &amp; alloys</a>
          <a href="#catalogue">Extended catalogue</a>
        </div>
      </nav>

      <section className="sec wrap" style={{ paddingTop: 40 }} aria-labelledby="by-sector">
        <SecHead eyebrow="By sector" id="by-sector" title={<>Our <span className="accent">Sectors</span></>} />
        <div style={{ display: "grid", gap: 16 }}>
          {sectors.map((s) => (
            <div key={s.slug} id={s.slug} className={`band tone-${s.tone}`} style={{ padding: "clamp(22px,3vw,36px)", scrollMarginTop: 150, borderRadius: 26 }}>
              <div style={{ display: "flex", justifyContent: "space-between", gap: 16, flexWrap: "wrap", alignItems: "center", marginBottom: 20 }}>
                <div style={{ display: "flex", gap: 12, alignItems: "center" }}><Tile name={s.icon} tone={s.tone === "red" || s.tone === "ink" ? "paper" : tileTone[s.tone]} /><h3 className="h3">{s.name}</h3></div>
                <Link className="btn btn-ghost btn-sm" href={`/sectors/${s.slug}#products`}>Full detail</Link>
              </div>
              <div className="cards-4">
                {s.groups.map((g) => (
                  <Link key={g.id} href={`/sectors/${s.slug}#${g.id}`} className="card" style={{ color: "var(--ink)" }}>
                    <h4 style={{ fontSize: 16, fontWeight: 600 }}>{g.title}</h4>
                    <p style={{ fontSize: 13.5 }}>{g.rows.map((r) => r.name).join(", ")}</p>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="sec-tight wrap" id="materials" style={{ scrollMarginTop: 150 }}>
        <Link href="/products/materials" className="band band-row" style={{ background: "radial-gradient(120% 140% at 100% 0%, #1c3290, var(--ink) 60%)", color: "#fff", textDecoration: "none" }}>
          <div>
            <p className="eyebrow" style={{ color: "rgba(255,255,255,.8)" }}>Industrial &amp; Manufacturing</p>
            <h2 className="h2" style={{ marginTop: 12, fontSize: "clamp(28px,4vw,48px)" }}>High-Grade Steel &amp; <span className="accent">Alloys</span></h2>
            <p style={{ marginTop: 12, color: "rgba(255,255,255,.78)", maxWidth: 560 }}>Alloy Steel · HSLA Steel · Stainless Steel · Nickel-Based Superalloys · Titanium Alloys · Tool &amp; Die Steel</p>
          </div>
          <span className="go" style={{ width: 56, height: 56, borderRadius: 999, background: "var(--red)", display: "grid", placeItems: "center" }}><span style={{ width: 22 }}><Icon name="arrow" /></span></span>
        </Link>
      </section>

      <section className="sec" id="catalogue" style={{ background: "var(--bg-soft)", scrollMarginTop: 90 }} aria-labelledby="cat-title">
        <div className="wrap">
          <SecHead eyebrow="Extended catalogue" id="cat-title" title={<>{total} product <span className="accent">categories</span></>} aside={<>Categories with a page of their own are marked <b style={{ color: "var(--red)" }}>●</b></>} />
          <div className="cards-3">
            {catalogue.map((c) => (
              <div key={c.id} id={c.id} className="card" style={{ scrollMarginTop: 150 }}>
                <h3>{c.title}</h3>
                <ul style={{ listStyle: "none", padding: 0, margin: "6px 0 0", display: "grid", gap: 2 }}>
                  {c.items.map((it) => (
                    <li key={it.slug}>
                      <Link href={legacyPathBySrc[it.slug] ?? `/contact?item=${encodeURIComponent(it.name)}`} style={{ display: "flex", justifyContent: "space-between", gap: 12, padding: "7px 0", borderTop: "1px solid var(--line)", textDecoration: "none", fontSize: 14.5, fontWeight: legacyPathBySrc[it.slug] ? 600 : 400 }}>
                        <span>{it.name}{legacyPathBySrc[it.slug] ? <b style={{ color: "var(--red)", marginLeft: 6 }}>●</b> : null}</span><span style={{ width: 14, color: "var(--muted)", flex: "none" }}><Icon name="arrow" /></span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <div style={{ marginTop: "auto", paddingTop: 8 }}><QuoteLink item={c.title} label="Quote this category" /></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
