import Link from "next/link";
import { PageHero, SecHead, Confirm } from "@/components/Blocks";
import { Chip, Icon, Tile } from "@/components/Icons";
import { getOriginal, tc } from "@/lib/original";

// Original teko.com.pk "Turnkey Projects" and "Case Studies" pages, verbatim.
export const metadata = { title: "Projects", description: "Turnkey projects and case studies. We are specialists in advanced solutions for the manufacture of high value-added components." };

export default function Projects() {
  const tk = getOriginal("turnkey-projects").blocks;
  const paras = tk.filter((b) => b.t === "p" && !b.x.endsWith(":")) as { x: string }[];
  const careLabel = (tk.find((b) => b.t === "p" && b.x.endsWith(":")) as { x: string }).x;
  const care = (tk.find((b) => b.t === "ul") as { items: string[] }).items;
  const cs = getOriginal("case-studies").blocks;
  const cases: { name: string; text: string }[] = [];
  cs.forEach((b, i) => { if (b.t === "h" && b.l === 3) { const n = cs[i + 1]; cases.push({ name: b.x, text: n && n.t === "p" ? n.x : "" }); } });
  return (
    <>
      <PageHero crumbs={[{ label: "Projects" }]} title={<>Transforming ideas <Chip name="check" tone="red" r={-5} /> into <span className="accent">reality</span></>} lead={paras[0].x} />
      <section className="sec wrap" id="turnkey" style={{ paddingTop: 32, scrollMarginTop: 90 }} aria-labelledby="tk-title">
        <SecHead eyebrow="Turnkey projects" id="tk-title" title={<>Turnkey <span className="accent">Projects</span></>} />
        <div className="cards-2" style={{ gap: 20 }}>
          {paras.slice(1, 5).map((p, i) => (
            <div className="card" key={i}><Tile name={["search", "cpu", "truck", "wrench"][i]} tone={i === 0 ? "red" : "soft"} /><p style={{ color: "var(--ink)", fontSize: 16.5 }}>{p.x}</p></div>
          ))}
        </div>
        <div className="band band-sky" style={{ marginTop: 24 }}>
          <p className="big-statement" style={{ fontSize: "clamp(22px,2.6vw,32px)" }}>{paras[5]?.x}</p>
          <p className="eyebrow" style={{ marginTop: 24 }}>{tc(careLabel.replace(/:$/, ""))}</p>
          <ul className="orig-chips" style={{ marginTop: 14 }}>{care.map((c) => <li key={c} style={{ background: "#fff" }}>{c}</li>)}</ul>
        </div>
      </section>
      <section className="sec" id="case-studies" style={{ background: "var(--bg-soft)", scrollMarginTop: 90 }} aria-labelledby="cs-title">
        <div className="wrap">
          <SecHead eyebrow="Case studies" id="cs-title" title={<>Case <span className="accent">Studies</span></>} />
          <div className="cards-3">
            {cases.map((c, i) => (
              <article className="card" key={c.name}><span style={{ fontSize: 28, fontWeight: 500, color: "var(--red)" }}>{String(i + 1).padStart(2, "0")}</span><h3>{tc(c.name)}</h3><p>{c.text}</p></article>
            ))}
          </div>
          <div style={{ marginTop: 20 }}><Confirm>These six case studies are the old site&apos;s, carried over word for word. They name overseas machine-tool customers and read as if copied from another manufacturer&apos;s site. Teko should confirm them, or replace them with its own projects, before launch.</Confirm></div>
          <div style={{ marginTop: 28 }}><Link className="btn btn-primary" href="/contact">Contact us <span className="arr" style={{ width: 16 }}><Icon name="arrow" /></span></Link></div>
        </div>
      </section>
    </>
  );
}
