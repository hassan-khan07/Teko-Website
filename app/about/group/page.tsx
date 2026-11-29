import { about, corporate, group, home } from "@/content/company";
import { PageHero, Confirm } from "@/components/Blocks";
import { Chip, Icon, Tile } from "@/components/Icons";

export const metadata = { title: "Our Group Structure", description: about.groupText };

export default function Group() {
  return (
    <>
      <PageHero crumbs={[{ href: "/about", label: "About" }, { label: "Group companies" }]} title={<>TEKO GROUP <Chip name="globe" tone="sky" r={-5} /> <span className="accent">Integrated Engineering Excellence</span></>} lead={about.groupText} />
      <section className="sec wrap" style={{ paddingTop: 24 }}>
        <div style={{ display: "grid", gap: 14 }}>
          {group.map((g, i) => (
            <div key={g.name} className="card list-card">
              <Tile name={["pin", "search", "globe", "truck"][i]} tone={["ink", "red", "sky", "soft"][i]} />
              <div>
                <p className="muted" style={{ fontSize: 13, fontWeight: 600, letterSpacing: ".06em" }}>{g.code} · {g.country.toUpperCase()} · {g.role}</p>
                <h2 className="h3" style={{ marginTop: 4 }}>{home.groupList[i]}</h2>
                {i > 0 ? <p style={{ marginTop: 6 }} className="muted">Subsidiary: {corporate.subsidiaries[i - 1]}</p> : null}
              </div>
              {g.url ? <a className="btn btn-ghost btn-sm" href={g.url}>Website <span style={{ width: 14 }}><Icon name="arrow" /></span></a> : <span className="badge">Head office</span>}
            </div>
          ))}
        </div>
        <div style={{ marginTop: 24 }}><Confirm>The old Corporate page lists the logistics subsidiary as &ldquo;Teko Logistics Pvt Ltd&rdquo;; the home and About pages call it Tashkur Logistics (Corporation). Teko should confirm the correct name.</Confirm></div>
      </section>
    </>
  );
}
