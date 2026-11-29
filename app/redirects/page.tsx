import Link from "next/link";
import { coverage } from "@/content/coverage";
import { PageHero } from "@/components/Blocks";
export const metadata = { title: "Page coverage & redirects", robots: { index: false } };
export default function Redirects() {
  const byPage = coverage.reduce<Record<string, number>>((a, r) => ((a[r.page] = (a[r.page] || 0) + 1), a), {});
  return (
    <>
      <PageHero crumbs={[{ label: "Page coverage" }]} title={<>Every old page, <span className="accent">accounted for</span></>} lead={`All ${coverage.length} pages in the current teko.com.pk sitemap, and where their content lives in the new site. ${coverage.filter((r) => r.content === "verbatim").length} old pages had text, and all of it is carried over word for word. The rest had a title only. In production each old URL 301-redirects to its new home.`} />
      <section className="sec wrap" style={{ paddingTop: 24 }}>
        <div className="tags" style={{ marginBottom: 24 }}>{Object.entries(byPage).sort((a, b) => b[1] - a[1]).map(([p, n]) => <span className="tag" key={p}>{p}: <b>{n}</b></span>)}</div>
        <div className="table-scroll">
          <table className="table cov-table stack-sm">
            <thead><tr><th scope="col">Old URL</th><th scope="col">New location</th><th scope="col">Page</th><th scope="col">Old content</th><th scope="col">Note</th></tr></thead>
            <tbody>{coverage.map((r) => {
              const [path, hash] = r.new.split("#");
              return <tr key={r.old}><td>{r.old}</td><td data-l="New"><Link href={path + (hash ? `#${hash}` : "")}>{r.new}</Link></td><td data-l="Page"><span className={`badge${r.page === "Retired" ? " r" : ""}`}>{r.page}</span></td><td data-l="Old content">{r.content === "verbatim" ? <b style={{ color: "var(--red)" }}>Text, carried over</b> : <span className="muted">Title only</span>}</td><td data-l="Note" className="muted">{r.note}</td></tr>;
            })}</tbody>
          </table>
        </div>
      </section>
    </>
  );
}
