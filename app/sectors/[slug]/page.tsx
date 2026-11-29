import Link from "next/link";
import type { Metadata } from "next";
import { sectors, getSector } from "@/content/sectors";
import { CredStrip, PageHero, QuoteLink, SecHead, Confirm } from "@/components/Blocks";
import { Chip, Icon, Tile } from "@/components/Icons";
import { Visual } from "@/components/Visual";

export const dynamicParams = false;
export function generateStaticParams() { return sectors.map((s) => ({ slug: s.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const s = getSector((await params).slug);
  return { title: s.name, description: s.overview.slice(0, 155) };
}

const heroTone: Record<string, string> = { sky: "", red: "warm", paper: "paper", ink: "ink" };
const tileTone: Record<string, string> = { sky: "sky", red: "red", paper: "teal", ink: "ink" };
const visual: Record<string, "radar" | "grid" | "clinic" | "steel"> = { "strategic-government": "radar", "energy-infrastructure": "grid", "healthcare-medical": "clinic", "industrial-manufacturing": "steel" };

export default async function SectorPage({ params }: { params: Promise<{ slug: string }> }) {
  const s = getSector((await params).slug);
  const others = sectors.filter((o) => o.slug !== s.slug);
  return (
    <>
      <PageHero
        tone={heroTone[s.tone]}
        crumbs={[{ href: "/sectors", label: "Sectors" }, { label: s.short }]}
        title={<>{s.headline[0]} <Chip name={s.icon} tone={tileTone[s.tone]} r={-5} /> <span className="accent">{s.headline[1]}</span></>}
        lead={<><b style={{ display: "block", fontSize: 13, letterSpacing: ".18em", textTransform: "uppercase", color: "var(--red)", marginBottom: 8 }}>Sector Overview</b>{s.overview}</>}
        aside={<div style={{ height: 300, borderRadius: 24, overflow: "hidden", boxShadow: "var(--shadow-lg)" }}><Visual kind={visual[s.slug]} tag={s.short} cap="Photography to come: installed equipment in this sector" photo={`sector-${s.slug}`} alt={s.name} /></div>}
      >
        <div className="hero-ctas" style={{ justifyContent: "flex-start", marginTop: 28 }}>
          <Link className="btn btn-primary" href={`/contact?sector=${s.slug}`}>Request a quote <span className="arr" style={{ width: 16 }}><Icon name="arrow" /></span></Link>
          <a className="btn btn-ghost" href="#products">See products</a>
        </div>
      </PageHero>

      <section className="wrap" aria-label="Credentials"><CredStrip /></section>

      {/* Key capabilities */}
      <section className="sec wrap" aria-labelledby="cap-title">
        <SecHead eyebrow="A" id="cap-title" title={<>Key <span className="accent">Capabilities</span></>} />
        <div className="cards-3">
          {s.capabilities.map((c, i) => (
            <div className="card" key={c.name}><Tile name={["layers", "globe", "check", "doc", "truck"][i % 5]} tone={i === 0 ? tileTone[s.tone] : "soft"} /><h3 style={{ marginTop: 8 }}>{c.name}</h3><p>{c.text}</p></div>
          ))}
        </div>
      </section>

      {/* Solutions */}
      <section className="sec" style={{ background: "var(--bg-soft)" }} aria-labelledby="sol-title">
        <div className="wrap">
          <SecHead eyebrow="B" id="sol-title" title={<>Solutions <span className="accent">We Provide</span></>} />
          <div className="table-scroll">
            <table className="table stack-sm" style={{ background: "#fff" }}>
              <thead><tr><th scope="col">Solution</th><th scope="col">Description</th><th scope="col">Key Applications</th></tr></thead>
              <tbody>
                {s.solutions.map((r) => (
                  <tr key={r.name}><td>{r.name}</td><td data-l="Description">{r.text}</td><td data-l="Applications" className="muted">{r.apps}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="sec" id="products" style={{ scrollMarginTop: 90 }} aria-labelledby="prod-title">
        <div className="wrap">
          <SecHead eyebrow="Products" id="prod-title" title={<>{s.name.split(" ")[0]} <span className="accent">product groups</span></>} />
          <nav className="subnav" aria-label="Product groups"><div className="row">{s.groups.map((g) => <a key={g.id} href={`#${g.id}`}>{g.title}</a>)}{s.principals ? <a href="#principals">Principals</a> : null}</div></nav>
          {s.slug === "strategic-government" ? <div style={{ marginTop: 16 }}><Confirm>This sector shows the old site&apos;s product detail in full, as requested. Worth confirming with Teko that all of it can stay public.</Confirm></div> : null}
          <div>
            {s.groups.map((g, gi) => (
              <div className="pgroup" id={g.id} key={g.id}>
                <div className="side">
                  <span className="muted" style={{ fontSize: 13, fontWeight: 600 }}>{String.fromCharCode(65 + gi)}.</span>
                  <h3 className="h3">{g.title}</h3>
                  <p className="muted" style={{ fontSize: 15 }}>{g.intro}</p>
                  <QuoteLink item={`${s.short}: ${g.title}`} />
                </div>
                <div className="table-scroll">
                  <table className="table stack-sm">
                    <thead><tr><th scope="col">Product Category</th><th scope="col">Key Products</th><th scope="col">Applications</th></tr></thead>
                    <tbody>{g.rows.map((r) => <tr key={r.name}><td>{r.name}</td><td data-l="Key Products">{r.products}</td><td data-l="Applications" className="muted">{r.apps}</td></tr>)}</tbody>
                  </table>
                </div>
              </div>
            ))}
            {s.slug === "industrial-manufacturing" ? (
              <div className="pgroup" id="materials">
                <div className="side"><span className="muted" style={{ fontSize: 13, fontWeight: 600 }}>E.</span><h3 className="h3">High-Grade Steel &amp; Alloys</h3></div>
                <Link href="/products/materials" className="card" style={{ background: "var(--ink)", color: "#fff", borderColor: "var(--ink)", minHeight: 200 }}>
                  <Tile name="layers" tone="red" />
                  <h3 style={{ fontSize: 24, marginTop: "auto" }}>Open the materials catalogue</h3>
                </Link>
              </div>
            ) : null}
          </div>
        </div>
      </section>

      {s.principals ? (
        <section className="sec-tight wrap" id="principals" style={{ scrollMarginTop: 150 }} aria-labelledby="pr-title">
          <div className="band band-sky">
            <SecHead eyebrow="E" id="pr-title" title={<>Medical Principals <span className="accent">&amp; Partners</span></>} />
            <div className="cards-3">
              {s.principals.map((p) => (
                <div className="card" key={p.name}><h3>{p.name}</h3><p style={{ color: "var(--teal)", fontWeight: 600, fontSize: 13.5 }}>{p.field}</p><p>{p.products}</p></div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Advantages */}
      <section className="sec wrap" aria-labelledby="adv-title">
        <SecHead center eyebrow="C" id="adv-title" title={<>Our <span className="accent">Advantage</span></>} />
        <div className={`fgrid${s.advantages.length === 4 ? " four" : ""}`}>
          {s.advantages.map((a, i) => (
            <div className="fcard" key={a.name}><Tile name={["globe", "award", "truck", "wrench", "check"][i % 5]} tone={["red", "soft", "sky", "ink", "teal"][i % 5]} /><h3>{a.name}</h3><p>{a.text}</p></div>
          ))}
        </div>
      </section>

      {/* Other sectors */}
      <section className="sec-tight wrap" aria-labelledby="more-title">
        <h2 className="h3" id="more-title" style={{ marginBottom: 20 }}>Other sectors</h2>
        <div className="cards-3">
          {others.map((o) => (
            <Link className="card" key={o.slug} href={`/sectors/${o.slug}`}><Tile name={o.icon} tone={tileTone[o.tone]} /><h3 style={{ marginTop: 8 }}>{o.name}</h3><p>{o.groups.map((g) => g.title).join(" · ")}</p></Link>
          ))}
        </div>
      </section>
    </>
  );
}
