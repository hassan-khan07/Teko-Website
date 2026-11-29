import Link from "next/link";
import { materialFamilies, supplyForms } from "@/content/materials";
import { PageHero, QuoteLink, SecHead } from "@/components/Blocks";
import { Chip, Icon } from "@/components/Icons";

export const metadata = { title: "High-Grade Steel & Alloys", description: "Alloy steel, HSLA steel, stainless steel, nickel-based superalloys, titanium alloys and tool & die steel." };

export default function Materials() {
  return (
    <>
      <PageHero tone="ink" crumbs={[{ href: "/products", label: "Products" }, { label: "Steel & alloys" }]} title={<>High-Grade <Chip name="layers" tone="red" r={-5} /> <span className="accent">Steel &amp; Alloys</span></>}>
        <div className="hero-ctas" style={{ justifyContent: "flex-start", marginTop: 28 }}>
          <Link className="btn btn-primary" href="/contact?item=High-grade%20steel%20%26%20alloys">Request a materials quote <span className="arr" style={{ width: 16 }}><Icon name="arrow" /></span></Link>
        </div>
      </PageHero>
      <nav className="wrap subnav" aria-label="Material families" style={{ marginTop: 16 }}><div className="row">{materialFamilies.map((f) => <a key={f.id} href={`#${f.id}`}>{f.title}</a>)}<a href="#forms">Supply forms</a></div></nav>
      <section className="sec wrap" style={{ paddingTop: 24 }}>
        {materialFamilies.map((f) => (
          <div className="pgroup" key={f.id} id={f.id}>
            <div className="side"><h2 className="h3">{f.title}</h2><QuoteLink item={f.title} /></div>
            <div className="table-scroll">
              <table className="table stack-sm">
                <thead><tr><th scope="col">Product Category</th><th scope="col">Standard</th><th scope="col">Key Properties</th><th scope="col">Typical Applications</th></tr></thead>
                <tbody>{f.grades.map((g) => <tr key={g.grade}><td>{g.grade}</td><td data-l="Standard">{g.std}</td><td data-l="Properties">{g.props}</td><td data-l="Applications" className="muted">{g.apps}</td></tr>)}</tbody>
              </table>
            </div>
          </div>
        ))}
      </section>
      <section className="sec" id="forms" style={{ background: "var(--bg-soft)", scrollMarginTop: 150 }} aria-labelledby="forms-title">
        <div className="wrap">
          <SecHead eyebrow="Supply" id="forms-title" title={<>Product Forms &amp; <span className="accent">Supply Capabilities</span></>} />
          <div className="cards-4">
            {supplyForms.map((s) => <div className="card" key={s.form}><h3>{s.form}</h3><p style={{ color: "var(--ink)", fontWeight: 500 }}>{s.spec}</p><p>{s.apps}</p></div>)}
          </div>
        </div>
      </section>
    </>
  );
}
