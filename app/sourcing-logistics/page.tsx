import Link from "next/link";
import { company, footprint, group, home } from "@/content/company";
import { PageHero, SecHead } from "@/components/Blocks";
import { Chip, Icon, Tile } from "@/components/Icons";
import { Visual } from "@/components/Visual";
import { getOriginal, excerpt } from "@/lib/original";

// Copy from the original home page (Global Sourcing & Integrated Logistics), About page (footprint) and footer.
export const metadata = { title: "Global Sourcing & Integrated Logistics", description: home.sourcingText };

export default function Sourcing() {
  const tashkur = group[3];
  const scs = getOriginal("supply-chain-services");
  return (
    <>
      <PageHero crumbs={[{ label: "Sourcing & Logistics" }]} title={<>Global Sourcing <Chip name="ship" tone="sky" r={-5} /> &amp; <span className="accent">Integrated Logistics</span></>} lead={home.sourcingText}
        aside={<div style={{ height: 300, borderRadius: 24, overflow: "hidden", boxShadow: "var(--shadow-lg)" }}><Visual kind="port" tag={company.footerTitle} cap="Photography to come: port and warehouse operations" photo="sourcing-logistics" /></div>} />
      <section className="sec wrap" aria-labelledby="steps-title">
        <SecHead eyebrow={company.footerTitle} id="steps-title" title={<>From Factory <span className="accent">to Site</span></>} aside={company.footerLine} />
        <div className="cards-4">
          {home.sourcingPoints.map((p, i) => (
            <div className="card" key={p} style={i === 3 ? { background: "var(--red)", color: "#fff", borderColor: "var(--red)" } : undefined}>
              <span style={{ fontSize: 40, letterSpacing: "-.04em", fontWeight: 500, lineHeight: 1 }}>{String(i + 1).padStart(2, "0")}</span>
              <h3 style={{ marginTop: 18 }}>{p}</h3>
            </div>
          ))}
        </div>
      </section>
      <section className="sec" style={{ background: "var(--bg-soft)" }} aria-labelledby="fp-title">
        <div className="wrap">
          <SecHead eyebrow="Footprint" id="fp-title" title={<>Our <span className="accent">Footprint</span></>} />
          <div className="cards-3">
            {footprint.map((f, i) => <div className="card" key={f.title}><Tile name={["globe", "search", "pin"][i]} tone={["red", "sky", "ink"][i]} /><h3 style={{ marginTop: 8 }}>{f.title}</h3><p>{f.text}</p></div>)}
          </div>
        </div>
      </section>
      <section className="sec wrap" aria-labelledby="tk-title">
        <div className="band band-row" style={{ background: "linear-gradient(160deg,#fff0f0,#ffdfe0)" }}>
          <div>
            <p className="eyebrow">Supply Chain Services</p>
            <h2 className="h2" id="tk-title" style={{ marginTop: 12, fontSize: "clamp(28px,4vw,48px)" }}>{tashkur.name}</h2>
            <p className="lead" style={{ marginTop: 12, maxWidth: 560 }}>{excerpt(scs, 220)}</p>
          </div>
          <div style={{ display: "grid", gap: 10 }}>
            <Link className="btn btn-dark" href="/services/supply-chain-services">Supply Chain Services <span className="arr" style={{ width: 16 }}><Icon name="arrow" /></span></Link>
            <a className="btn btn-ghost" href={tashkur.url}>Visit Tashkur Logistics</a>
          </div>
        </div>
        <div style={{ textAlign: "center", marginTop: 40 }}><Link className="btn btn-primary" href="/contact">Contact us</Link></div>
      </section>
    </>
  );
}
