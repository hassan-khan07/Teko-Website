import Link from "next/link";
import { sectors } from "@/content/sectors";
import { legacyPages, legacyBase, type LegacySection } from "@/content/legacy";
import { getOriginal, tc } from "@/lib/original";
const sub = (k: LegacySection) => legacyPages[k].map((p) => [`${legacyBase[k]}/${p.slug}`, tc(getOriginal(p.src).title)] as [string, string]);
import { PageHero } from "@/components/Blocks";
export const metadata = { title: "Sitemap" };
const groups: [string, [string, string][]][] = [
  ["Main", [["/", "Home"], ["/sectors", "Sectors"], ["/products", "Products"], ["/products/materials", "Steel & alloys"], ["/services", "Services"], ["/sourcing-logistics", "Sourcing & logistics"], ["/projects", "Projects"]]],
  ["Sectors", sectors.map((s) => [`/sectors/${s.slug}`, s.name] as [string, string])],
  ["Company", [["/about", "About Us"], ["/about/group", "Group companies"], ["/about/company", "Corporate"], ["/about/careers", "People and Talent"], ["/about/facilities", "Facilities"], ["/news", "News & insights"]]],
  ["Contact & legal", [["/contact", "Contact Us"], ["/privacy", "Privacy Policy"], ["/terms", "Terms of use"], ["/redirects", "Old page coverage"]]],
  ["Services", sub("services")],
  ["Industries", sub("industries")],
  ["Products", sub("products")],
  ["R&D centres & labs", sub("facilities")],
];
export default function Sitemap() {
  return (
    <>
      <PageHero crumbs={[{ label: "Sitemap" }]} title="Sitemap" />
      <section className="sec wrap" style={{ paddingTop: 24 }}>
        <div className="cards-4">{groups.map(([h, links]) => <div className="card" key={h}><h2 className="h3" style={{ fontSize: 20 }}>{h}</h2><ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 8 }}>{links.map(([href, l]) => <li key={href}><Link href={href}>{l}</Link></li>)}</ul></div>)}</div>
      </section>
    </>
  );
}
