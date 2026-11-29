import Link from "next/link";
import { facilities, labs } from "@/content/company";
import { legacyPages } from "@/content/legacy";
import { getOriginal, tc, excerpt } from "@/lib/original";
import { PageHero, SecHead, Confirm } from "@/components/Blocks";
import { Chip, Icon, Tile } from "@/components/Icons";
import { Visual } from "@/components/Visual";

// Original teko.com.pk "Facilities" page copy (plus Manufacturing Facilities, R & D Center and Laboratory pages, which repeat it).
export const metadata = { title: "Facilities", description: "The Company has its own manufacturing facilities in Islamabad Pakistan, a Research & Development Center and a State-Of-The-Art Laboratory." };

export default function Facilities() {
  return (
    <>
      <PageHero tone="ink" crumbs={[{ href: "/about", label: "About" }, { label: "Facilities" }]} title={<>Teko <Chip name="factory" tone="red" r={-5} /> <span className="accent">Facilities</span></>} />
      <nav className="wrap subnav" aria-label="On this page" style={{ marginTop: 8 }}><div className="row"><a href="#manufacturing">Manufacturing Facilities</a><a href="#rd">Research &amp; Development Center</a><a href="#centres">R&amp;D centres</a><a href="#labs">Laboratory</a><a href="#certifications">Certifications</a></div></nav>
      <section className="sec wrap" id="manufacturing" style={{ scrollMarginTop: 150, paddingTop: 40 }}>
        <div className="orig-grid wide">
          <div className="orig">
            <h2>Manufacturing Facilities</h2>
            {facilities.manufacturing.split(/(?<=\.) (?=At Teko|We are now)/).map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
          </div>
          <div className="orig-aside" style={{ height: 420, borderRadius: 24, overflow: "hidden" }}><Visual kind="plant" tag="Islamabad" cap="Factory photography to come" photo="facilities-manufacturing" alt="Teko manufacturing facility, Islamabad" /></div>
        </div>
      </section>
      <section className="sec" id="rd" style={{ background: "var(--bg-soft)", scrollMarginTop: 150 }}>
        <div className="wrap orig">
          <h2>Research &amp; Development Center</h2>
          {facilities.rd.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
        </div>
      </section>
      <section className="sec wrap" id="centres" style={{ scrollMarginTop: 150 }} aria-labelledby="rdc-title">
        <SecHead eyebrow="R&D" id="rdc-title" title={<>R&amp;D centres <span className="accent">&amp; laboratories</span></>} />
        <div className="cards-3">
          {legacyPages.facilities.map((p, i) => {
            const o = getOriginal(p.src);
            return (
              <Link className="card" key={p.slug} href={`/about/facilities/${p.slug}`}>
                <Tile name={["bolt", "globe", "cpu", "search", "layers", "sun", "bolt", "cpu", "lock"][i]} tone={i % 3 === 0 ? "red" : "soft"} />
                <h3 style={{ marginTop: 8, fontSize: 18 }}>{tc(o.title)}</h3>
                <p style={{ fontSize: 14.5 }}>{excerpt(o, 130)}</p>
                <span className="quote-link" style={{ marginTop: "auto" }}>Read more <span style={{ width: 14 }}><Icon name="arrow" /></span></span>
              </Link>
            );
          })}
        </div>
      </section>
      <section className="sec" id="labs" style={{ background: "var(--bg-soft)", scrollMarginTop: 150 }} aria-labelledby="labs-title">
        <div className="wrap">
          <SecHead eyebrow="Laboratory" id="labs-title" title={<>State-Of-The-Art <span className="accent">Laboratory</span></>} aside={facilities.labsText} />
          <ol className="cards-3" style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {labs.map((l, i) => <li className="card" key={l} style={{ flexDirection: "row", alignItems: "center", gap: 16 }}><span style={{ fontSize: 28, fontWeight: 500, letterSpacing: "-.04em", color: "var(--red)", minWidth: 36 }}>{String(i + 1).padStart(2, "0")}</span><h3 style={{ fontSize: 16 }}>{l}</h3></li>)}
          </ol>
        </div>
      </section>
      <section className="sec-tight wrap" id="certifications" style={{ scrollMarginTop: 150 }}>
        <div className="band band-sky">
          <h2 className="h3" style={{ fontSize: "clamp(24px,3vw,34px)" }}>Certifications</h2>
          <p className="lead" style={{ marginTop: 12, maxWidth: 760 }}>{facilities.awards}</p>
          <div className="cards-3" style={{ marginTop: 24 }}>{[1, 2, 3].map((i) => <div key={i} style={{ height: 180, borderRadius: 16, overflow: "hidden" }}><Visual kind="lab" tag={`Award ${i}`} cap="Scan with caption to come" /></div>)}</div>
        </div>
        <div style={{ marginTop: 20 }}><Confirm>The old page promises &ldquo;a detailed list&rdquo; of awards but never shows one. Teko should supply the award scans, and confirm which facilities, R&amp;D centres and labs it operates today.</Confirm></div>
      </section>
    </>
  );
}
