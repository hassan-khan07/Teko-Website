import Link from "next/link";
import { sectors } from "@/content/sectors";
import { industries } from "@/content/catalogue";
import { legacyPathBySrc } from "@/content/legacy";
import { company } from "@/content/company";
import { PageHero, SecHead } from "@/components/Blocks";
import { Chip, Icon, Tile } from "@/components/Icons";
import { Visual } from "@/components/Visual";

export const metadata = { title: "Sectors", description: "Teko serves Pakistan's strategic & government, energy & infrastructure, healthcare & medical and industrial & manufacturing sectors." };
const vis = ["radar", "grid", "clinic", "steel"] as const;
const tileTone: Record<string, string> = { sky: "sky", red: "red", paper: "teal", ink: "ink" };

export default function Sectors() {
  return (
    <>
      <PageHero crumbs={[{ label: "Sectors" }]} title={<>Our <Chip name="layers" tone="red" r={-5} /> <span className="accent">Sectors</span></>} lead={company.intro} />
      <section className="sec wrap" style={{ paddingTop: 24 }}>
        <div className="cards-2" style={{ gap: 20 }}>
          {sectors.map((s, i) => (
            <Link key={s.slug} href={`/sectors/${s.slug}`} className="card" style={{ padding: 0, overflow: "hidden" }}>
              <div style={{ height: 220 }}><Visual kind={vis[i]} tag={s.kicker} photo={`sector-${s.slug}`} alt={s.name} /></div>
              <div style={{ padding: 24, display: "grid", gap: 10 }}>
                <div style={{ display: "flex", gap: 12, alignItems: "center" }}><Tile name={s.icon} tone={tileTone[s.tone]} /><h2 className="h3">{s.name}</h2></div>
                <p>{s.overview.split(". ")[0]}.</p>
                <div className="tags">{s.groups.map((g) => <span className="tag" key={g.id}>{g.title}</span>)}</div>
                <span className="quote-link" style={{ marginTop: 6 }}>Explore sector <span style={{ width: 14 }}><Icon name="arrow" /></span></span>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <section className="sec" id="industries" style={{ background: "var(--bg-soft)", scrollMarginTop: 90 }} aria-labelledby="ind-title">
        <div className="wrap">
          <SecHead eyebrow="Industries" id="ind-title" title={<>Industries <span className="accent">we serve</span></>} />
          <div className="cards-4">
            {industries.map((d, i) => (
              <Link className="card" href={legacyPathBySrc[d.slug] ?? "/contact"} key={d.slug} style={{ minHeight: 120 }}><Tile name={["globe", "gear", "truck", "bolt", "flask", "factory", "layers", "pulse", "wrench", "search"][i]} tone="soft" /><h3 style={{ marginTop: "auto" }}>{d.name}</h3></Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
