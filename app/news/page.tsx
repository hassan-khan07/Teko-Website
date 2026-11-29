import Link from "next/link";
import { PageHero, SecHead } from "@/components/Blocks";
import { Chip, Icon, Tile } from "@/components/Icons";

export const metadata = { title: "News & insights", description: "Company news, technical articles, sector updates and press from TEKO Engineering & Scientific Solutions." };
const cats = [
  { id: "company-news", title: "Company news", text: "Contracts, partnerships, milestones and events.", icon: "news", tone: "red" },
  { id: "technical-articles", title: "Technical articles", text: "Guides on specifying equipment and materials, written by our engineers.", icon: "doc", tone: "sky" },
  { id: "sector-updates", title: "Sector updates", text: "What's changing in Pakistan's energy, healthcare, strategic and industrial markets.", icon: "layers", tone: "teal" },
];
const press = ["Corporate news", "Product news", "Supplier news", "Seminars & events"];

export default function News() {
  return (
    <>
      <PageHero crumbs={[{ label: "News & insights" }]} title={<>News and <Chip name="news" tone="red" r={-5} /> <span className="accent">insights</span></>} lead="Updates from across the Teko group, and practical know-how from our engineers." />
      <section className="sec wrap" style={{ paddingTop: 24 }}>
        <div className="cards-3">
          {cats.map((c) => (
            <div className="card" key={c.id} id={c.id} style={{ scrollMarginTop: 110, minHeight: 260 }}>
              <Tile name={c.icon} tone={c.tone} />
              <h2 className="h3" style={{ marginTop: 12 }}>{c.title}</h2>
              <p>{c.text}</p>
              <p className="badge" style={{ marginTop: "auto", alignSelf: "flex-start" }}>First posts coming soon</p>
            </div>
          ))}
        </div>
      </section>
      <section className="sec" id="press-room" style={{ background: "var(--bg-soft)", scrollMarginTop: 90 }} aria-labelledby="pr-title">
        <div className="wrap">
          <SecHead eyebrow="Press room" id="pr-title" title={<>For media and <span className="accent">partners</span></>} aside="Press enquiries, logos and company facts are available from our communications team." />
          <div className="cards-4">{press.map((p) => <div className="card" key={p}><h3>{p}</h3></div>)}</div>
          <div style={{ marginTop: 28 }}><Link className="btn btn-dark" href="/contact?item=Press%20enquiry">Press enquiry <span className="arr" style={{ width: 16 }}><Icon name="arrow" /></span></Link></div>
        </div>
      </section>
    </>
  );
}
