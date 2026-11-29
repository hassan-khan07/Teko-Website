import Link from "next/link";
import { corporate } from "@/content/company";
import { PageHero, SecHead, Confirm } from "@/components/Blocks";
import { Chip, Icon, Tile } from "@/components/Icons";

// Original teko.com.pk "Corporate" page copy, typos fixed only.
export const metadata = { title: "Corporate", description: "Teko's vision, mission, brands, subsidiaries, innovation, quality control, social commitments, environment, press room and certificates." };

export default function Company() {
  const nav = [["vision", "Vision & Mission"], ["brands", "Brands"], ["subsidiaries", "Subsidiaries"], ["innovation", "Innovation"], ["quality", "Quality Control"], ["social", "Social Commitments"], ["environment", "Environment"], ["press", "Press Room"], ["certificates", "Certificates"]];
  return (
    <>
      <PageHero tone="paper" crumbs={[{ href: "/about", label: "About" }, { label: "Corporate" }]} title={<>Teko <Chip name="heart" tone="teal" r={-5} /> <span className="accent">Corporate</span></>} />
      <nav className="wrap subnav" aria-label="On this page" style={{ marginTop: 8 }}><div className="row">{nav.map(([id, l]) => <a key={id} href={`#${id}`}>{l}</a>)}</div></nav>
      <section className="sec wrap" id="vision" style={{ scrollMarginTop: 150, paddingTop: 40 }}>
        <div className="cards-2" style={{ gap: 20 }}>
          <div className="band" style={{ background: "var(--ink)", color: "#fff" }}><h2 className="eyebrow" style={{ color: "rgba(255,255,255,.8)" }}>Our Vision</h2><p className="big-statement" style={{ marginTop: 18 }}>{corporate.vision}</p></div>
          <div className="band band-sky"><h2 className="eyebrow">Our Mission</h2><ol style={{ margin: "18px 0 0", paddingLeft: 22, display: "grid", gap: 10, fontSize: 18 }}>{corporate.mission.map((m) => <li key={m}>{m}</li>)}</ol></div>
        </div>
      </section>
      <section className="sec" id="brands" style={{ background: "var(--bg-soft)", scrollMarginTop: 150 }} aria-labelledby="br-title">
        <div className="wrap">
          <SecHead eyebrow="Partners" id="br-title" title={<span className="accent">Brands</span>} aside={corporate.brandsText} />
          <div className="cards-4">{corporate.brands.map((b) => <div className="card" key={b} style={{ minHeight: 80, justifyContent: "center", alignItems: "center", fontWeight: 650, fontSize: 17, letterSpacing: "-.01em" }}>{b}</div>)}</div>
          <div style={{ marginTop: 20 }}><Confirm>Brand names are the old Corporate page&apos;s list. Teko should confirm which relationships are current, and supply approved logos, before launch.</Confirm></div>
        </div>
      </section>
      <section className="sec wrap" id="subsidiaries" style={{ scrollMarginTop: 150 }} aria-labelledby="sub-title">
        <SecHead eyebrow="Group" id="sub-title" title={<span className="accent">Subsidiaries</span>} />
        <div className="cards-3">{corporate.subsidiaries.map((s, i) => <div className="card" key={s}><Tile name={["search", "globe", "truck"][i]} tone={["red", "sky", "ink"][i]} /><h3 style={{ marginTop: 8 }}>{s}</h3></div>)}</div>
      </section>
      <section className="sec" id="innovation" style={{ background: "var(--bg-soft)", scrollMarginTop: 150 }}>
        <div className="wrap cards-2" style={{ gap: 40 }}>
          <div><p className="eyebrow">R&amp;D</p><h2 className="h2" style={{ marginTop: 12 }}><span className="accent">Innovation</span></h2></div>
          <div>{corporate.innovation.map((p) => <p className="lead" key={p} style={{ marginTop: 0, marginBottom: 16 }}>{p}</p>)}</div>
        </div>
      </section>
      <section className="sec wrap" id="quality" style={{ scrollMarginTop: 150 }} aria-labelledby="q-title">
        <SecHead eyebrow="ISO 9001:2015" id="q-title" title={<>Quality <span className="accent">Control</span></>} aside={corporate.quality} />
        <h3 className="h3" style={{ marginTop: 8 }}>Quality Policy</h3>
        <p style={{ margin: "10px 0 20px", maxWidth: 760 }}>{corporate.policyLead}</p>
        <div className="cards-4">{corporate.policy.map((q, i) => <div className="card" key={q}><span style={{ fontSize: 32, fontWeight: 500, color: "var(--red)", letterSpacing: "-.04em" }}>{i + 1}</span><p style={{ color: "var(--ink)" }}>{q}</p></div>)}</div>
      </section>
      <section className="sec" style={{ background: "var(--bg-soft)" }}>
        <div className="wrap cards-2" style={{ gap: 20 }}>
          <div className="card" id="social" style={{ scrollMarginTop: 150 }}><Tile name="users" tone="red" /><h2 className="h3" style={{ marginTop: 8 }}>Social Commitments</h2><p>{corporate.social}</p></div>
          <div className="card" id="environment" style={{ scrollMarginTop: 150 }}><Tile name="leaf" tone="teal" /><h2 className="h3" style={{ marginTop: 8 }}>Environment</h2><p>{corporate.environment} <Link href="/contact">here</Link>.</p></div>
        </div>
      </section>
      <section className="sec wrap" id="press" style={{ scrollMarginTop: 150 }} aria-labelledby="pr-title">
        <SecHead eyebrow="Blog" id="pr-title" title={<>Press <span className="accent">Room</span></>} aside={<Link className="quote-link" href="/news">News &amp; insights <span style={{ width: 14 }}><Icon name="arrow" /></span></Link>} />
        <div className="cards-4">{corporate.press.map((p) => <Link className="card" href="/news" key={p}><Tile name="doc" tone="soft" /><h3 style={{ marginTop: 8 }}>{p}</h3></Link>)}</div>
      </section>
      <section className="sec-tight wrap" id="certificates" style={{ scrollMarginTop: 150 }} aria-labelledby="ct-title">
        <SecHead eyebrow="Registrations" id="ct-title" title={<span className="accent">Certificates</span>} />
        <div className="cards-3">{corporate.certificates.map((c, i) => <div className="card" key={c}><span style={{ fontSize: 28, fontWeight: 500, color: "var(--red)" }}>{i + 1}</span><p style={{ color: "var(--ink)", fontWeight: 500 }}>{c}</p></div>)}</div>
      </section>
    </>
  );
}
