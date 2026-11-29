import Link from "next/link";
import { about, company, credentials, footprint, group, timeline } from "@/content/company";
import { PageHero, SecHead, Confirm } from "@/components/Blocks";
import { Chip, Icon, Tile } from "@/components/Icons";
import { Visual } from "@/components/Visual";

// Original teko.com.pk "About Us" page copy, typos fixed only.
export const metadata = { title: "About Us", description: "Teko Global Vision Group has been at the forefront of engineering and technology solutions since 1998." };

export default function About() {
  return (
    <>
      <PageHero crumbs={[{ label: "About" }]} title={<>About Teko <Chip name="globe" tone="sky" r={-5} /> Global Vision <span className="accent">Group</span></>} lead={about.subtitle} />
      <section className="sec wrap" style={{ paddingTop: 24 }}>
        <div className="split">
          <p className="eyebrow">About Us</p>
          <div>
            <p className="big-statement">{about.paragraphs[0]}</p>
            <div className="two-col">
              <p>{about.paragraphs[1]}</p>
              <p>{about.paragraphs[2]}</p>
            </div>
          </div>
        </div>
      </section>
      <section className="sec-tight wrap" aria-labelledby="gs-title">
        <SecHead eyebrow={about.groupTitle} id="gs-title" title={<>TEKO GROUP <span className="accent">Integrated Engineering Excellence</span></>} aside={about.groupText} />
        <div className="group-grid">{group.map((g) => <div className="gcard" key={g.name}><div className="code"><span>{g.code}</span><span>{g.country}</span></div><h3>{g.name}</h3><p>{g.role}</p></div>)}</div>
        <Link className="quote-link" href="/about/group" style={{ marginTop: 18 }}>Group companies <span style={{ width: 14 }}><Icon name="arrow" /></span></Link>
      </section>
      <section className="sec" style={{ background: "var(--bg-soft)" }} aria-labelledby="fp-title">
        <div className="wrap">
          <SecHead eyebrow="Footprint" id="fp-title" title={<>Our <span className="accent">Footprint</span></>} />
          <div className="cards-3">{footprint.map((f, i) => <div className="card" key={f.title}><Tile name={["globe", "search", "pin"][i]} tone={["red", "sky", "ink"][i]} /><h3 style={{ marginTop: 8 }}>{f.title}</h3><p>{f.text}</p></div>)}</div>
        </div>
      </section>
      <section className="sec wrap" id="certifications" style={{ scrollMarginTop: 90 }} aria-labelledby="cert-title">
        <SecHead eyebrow={company.badges} id="cert-title" title={<>Certifications &amp; <span className="accent">Accreditations</span></>} />
        <div className="table-scroll">
          <table className="table stack-sm">
            <tbody>{credentials.map((c) => <tr key={c.short}><td>{c.label}</td><td data-l="Reference" className="muted">{c.ref}</td></tr>)}</tbody>
          </table>
        </div>
      </section>
      <section className="sec" style={{ background: "var(--bg-soft)" }} aria-labelledby="hist-title">
        <div className="wrap">
          <SecHead eyebrow="History" id="hist-title" title={<>Our <span className="accent">History</span></>} />
          <div className="tl">{timeline.map((t, i) => <div className="tl-item" key={t.year + i}><div className="y">{t.year}</div><h3>{t.title}</h3></div>)}</div>
          <div style={{ marginTop: 28 }}><Confirm>The old site lists 2023 as &ldquo;23 years in China&rdquo; but elsewhere says 25, and repeats &ldquo;Medical Division Launched&rdquo; for both 2024 and 2026. Teko should confirm the correct dates.</Confirm></div>
        </div>
      </section>
      <section className="sec wrap" aria-labelledby="lead-title">
        <div className="cards-2" style={{ gap: 40, alignItems: "center" }}>
          <div style={{ height: 380, borderRadius: 24, overflow: "hidden" }}><Visual kind="office" tag="Leadership" cap="Portrait of the CEO to come" /></div>
          <div>
            <p className="eyebrow">Leadership</p>
            <blockquote style={{ margin: "18px 0 0", fontSize: "clamp(24px,3vw,36px)", lineHeight: 1.25, letterSpacing: "-.025em" }} id="lead-title">&ldquo;{about.ceoQuote}&rdquo;</blockquote>
            <p style={{ marginTop: 18, fontWeight: 600 }}>{about.ceoTitle}</p>
          </div>
        </div>
      </section>
      <section className="sec-tight wrap" aria-labelledby="visit-title">
        <SecHead eyebrow="Islamabad" id="visit-title" title={<>Visit <span className="accent">Teko</span></>} />
        <div className="cards-2" style={{ gap: 20 }}>
          <div className="map" style={{ display: "grid", placeItems: "center", padding: 24 }}>
            <div style={{ textAlign: "center" }}><Tile name="pin" tone="red" /><p style={{ marginTop: 12, fontWeight: 600 }}>Google Map embed</p><p className="muted" style={{ fontSize: 14 }}>RCCI Industrial Area, Islamabad</p></div>
          </div>
          <div className="card soft" style={{ justifyContent: "center" }}>
            <address style={{ fontStyle: "normal", fontSize: 18, lineHeight: 1.6 }}>{company.address.map((l) => <span key={l} style={{ display: "block" }}>{l}</span>)}</address>
            <p><a href={`tel:${company.phones[0].replace(/\s/g, "")}`}>{company.phones[0]}</a> · <a href={`mailto:${company.email}`}>{company.email}</a></p>
            <a className="btn btn-dark" style={{ alignSelf: "flex-start", marginTop: 8 }} href="https://maps.google.com/?q=RCCI+Industrial+Area+Islamabad">Get directions</a>
          </div>
        </div>
      </section>
    </>
  );
}
