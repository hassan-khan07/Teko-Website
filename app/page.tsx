import Link from "next/link";
import { sectors } from "@/content/sectors";
import { about, company, futureVision, group, home } from "@/content/company";
import { CredStrip, SecHead } from "@/components/Blocks";
import { Chip, Icon, Tile } from "@/components/Icons";
import { Visual } from "@/components/Visual";

// Every sentence on this page is the original teko.com.pk home page copy (typos fixed only).
export default function Home() {
  const pointIcons = [["globe", "red"], ["ship", "sky"], ["doc", "teal"], ["truck", "ink"]];
  return (
    <>
      <section className="hero field">
        <div className="clouds" />
        <div className="sun" />
        <div className="wrap hero-inner">
          <span className="pill"><span className="dot" style={{ width: 24 }}><Icon name="award" /></span><b>{company.legal}</b><span className="hide-sm"> · {company.badges}</span></span>
          <h1 className="display">
            Precision. <Chip name="globe" tone="sky" r={-6} /> Engineering. <span className="accent">Integrity.</span> <Chip name="check" tone="red" r={5} />
          </h1>
          <p className="lead" style={{ maxWidth: 680 }}>{company.intro}</p>
          <div className="hero-ctas">
            <Link className="btn btn-primary" href="/contact">Contact us <span className="arr" style={{ width: 16 }}><Icon name="arrow" /></span></Link>
            <Link className="btn btn-ghost" href="/sectors">{home.sectorsTitle}</Link>
          </div>
        </div>
        <div className="hero-strip" aria-label={home.sectorsTitle}>
          <Visual kind="radar" tag="Strategic" photo="home-strategic" />
          <Visual kind="grid" tag="Energy" photo="home-energy" />
          <Visual kind="port" tag="Sourcing & logistics" cap={home.sourcingPoints.join(" · ")} photo="home-logistics" />
          <Visual kind="clinic" tag="Healthcare" photo="home-healthcare" />
          <Visual kind="steel" tag="Industrial" photo="home-industrial" />
        </div>
      </section>

      <section className="wrap" style={{ paddingTop: 56 }} aria-label="Credentials">
        <CredStrip />
      </section>

      <section className="sec wrap">
        <div className="split">
          <p className="eyebrow">{about.title}</p>
          <div>
            <p className="big-statement">{about.paragraphs[0].split(". ").slice(0, 2).join(". ")}.</p>
            <div className="two-col">
              <p>{about.paragraphs[0].split(". ").slice(2).join(". ")}</p>
              <p>{about.paragraphs[2]}</p>
            </div>
            <div className="stats">
              <div className="stat"><div className="n">1998</div><div className="l">Founded in<br />Pakistan</div></div>
              <div className="stat"><div className="n accent">25</div><div className="l">Years deep<br />in China</div></div>
              <div className="stat"><div className="n">4</div><div className="l">Our<br />sectors</div></div>
              <div className="stat"><div className="n">4</div><div className="l">Group<br />companies</div></div>
            </div>
            <Link href="/about" className="quote-link" style={{ marginTop: 20 }}>About Us <span style={{ width: 14 }}><Icon name="arrow" /></span></Link>
          </div>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }} aria-labelledby="sectors-title">
        <div className="wrap">
          <SecHead center eyebrow="Teko" id="sectors-title" title={<>Our <span className="accent">Sectors</span></>} />
          <div className="stack">
            {sectors.map((s, i) => (
              <Link key={s.slug} href={`/sectors/${s.slug}`} className={`scard tone-${s.tone}`}>
                <div className="num"><small>{s.kicker}</small> {home.sectorCards[i]}</div>
                <p className={s.tone === "red" || s.tone === "ink" ? "" : "muted"} style={{ opacity: s.tone === "red" || s.tone === "ink" ? .9 : 1 }}>{s.overview.split(". ")[0]}.</p>
                <ul aria-label={`${s.short} product groups`}>{s.groups.map((g) => <li key={g.id}>{g.title}</li>)}</ul>
                <span className="go" aria-hidden="true"><span style={{ width: 18 }}><Icon name="arrow" /></span></span>
                <span className="sr-only">Explore {s.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="sec" style={{ background: "var(--bg-soft)" }} aria-labelledby="e2e-title">
        <div className="wrap">
          <SecHead eyebrow="Sourcing" id="e2e-title" title={<>Global Sourcing &amp; <span className="accent">Integrated Logistics</span></>} />
          <div className="acc-wrap">
            <div>
              <p className="lead" style={{ marginTop: 0 }}>{home.sourcingText}</p>
              <div style={{ display: "grid", gap: 12, marginTop: 24 }}>
                {home.sourcingPoints.map((p, i) => (
                  <div key={p} className="flow-step" style={{ background: "#fff", border: "1px solid var(--line)", borderRadius: 16, padding: "14px 16px" }}><Tile name={pointIcons[i][0]} tone={pointIcons[i][1]} /><div><b style={{ fontSize: 17 }}>{p}</b></div></div>
                ))}
              </div>
              <Link href="/sourcing-logistics" className="quote-link" style={{ marginTop: 20 }}>Sourcing &amp; logistics <span style={{ width: 14 }}><Icon name="arrow" /></span></Link>
            </div>
            <div className="acc-visual field">
              <div className="grain-overlay" />
              <div className="flow-card">
                <p className="eyebrow">{company.footerTitle}</p>
                <h4 style={{ fontSize: 22, lineHeight: 1.25, marginTop: 14 }}>{company.footerLine}</h4>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec" aria-labelledby="why-title">
        <div className="wrap">
          <SecHead center eyebrow="C" id="why-title" title={<>Our <span className="accent">Advantage</span></>} />
          <div className="fgrid four">
            {sectors[0].advantages.map((a, i) => (
              <div className="fcard" key={a.name}><Tile name={["globe", "award", "lock", "truck"][i % 4]} tone={["red", "soft", "ink", "sky"][i % 4]} /><h3>{a.name}</h3><p>{a.text}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 40 }} aria-labelledby="group-title">
        <div className="wrap">
          <SecHead eyebrow="Teko Group" id="group-title" title={<>Our Group <span className="accent">Companies</span></>} aside={<Link className="quote-link" href="/about/group">Our Group Structure <span style={{ width: 14 }}><Icon name="arrow" /></span></Link>} />
          <div className="group-grid">
            {group.map((g, i) => (
              <div className="gcard" key={g.name} style={i === 0 ? { background: "var(--ink)", color: "#fff", borderColor: "var(--ink)" } : i === 3 ? { background: "var(--red-soft)", borderColor: "#f7cfd1" } : undefined}>
                <div className="code" style={i === 0 ? { color: "rgba(255,255,255,.7)" } : undefined}><span>{g.code}</span><span>{g.country}</span></div>
                <h3>{home.groupList[i].replace(/ \(.*\)$/, "")}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec-tight wrap">
        <div className="band band-sky">
          <div className="cards-2" style={{ gap: 40, alignItems: "start" }}>
            <div>
              <h2 className="h3" style={{ fontSize: "clamp(26px,3vw,38px)" }}>{home.trustedTitle}</h2>
              <div className="tags" style={{ marginTop: 22 }}>
                {home.trusted.map((t) => <span className="tag" key={t} style={{ fontSize: 14, padding: "7px 14px" }}>{t}</span>)}
              </div>
            </div>
            <div>
              <p className="eyebrow">Medical Principals &amp; Partners</p>
              <div style={{ display: "grid", gap: 10, marginTop: 14 }}>
                {sectors[2].principals!.map((p) => (
                  <div key={p.name} style={{ background: "#fff", border: "1px solid var(--line)", borderRadius: 16, padding: "14px 18px" }}>
                    <b style={{ fontSize: 16 }}>{p.name}</b>
                    <div className="muted" style={{ fontSize: 13.5 }}>{p.field} · {p.products}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec-tight wrap" aria-labelledby="vision-title">
        <div className="band field" style={{ background: "linear-gradient(160deg,#fff0f0,#ffdfe0)", textAlign: "center", padding: "clamp(48px,8vw,110px) clamp(20px,5vw,64px)" }}>
          <div className="blob" style={{ width: 520, height: 420, left: -200, top: -120, background: "radial-gradient(closest-side, rgba(255,255,255,.95), rgba(255,255,255,0))" }} />
          <h2 id="vision-title" className="h2" style={{ margin: "0 auto", fontSize: "clamp(32px,5vw,64px)" }}>
            Our Future <Chip name="pulse" tone="teal" r={-5} /> <span className="accent">Vision</span>
          </h2>
          <p className="lead" style={{ maxWidth: 760, margin: "24px auto 0", textAlign: "left" }}>{futureVision}</p>
          <div className="hero-ctas" style={{ marginTop: 28 }}>
            <Link className="btn btn-dark" href="/sectors/healthcare-medical">Healthcare &amp; Medical Technology</Link>
          </div>
        </div>
      </section>
    </>
  );
}
