import Link from "next/link";
import type { ReactNode } from "react";
import { credentials } from "@/content/company";
import { Icon, Tile } from "./Icons";

export function PageHero({ crumbs, title, lead, tone = "", aside, children }: { crumbs: { href?: string; label: string }[]; title: ReactNode; lead?: ReactNode; tone?: string; aside?: ReactNode; children?: ReactNode }) {
  return (
    <section className={`phero field ${tone}`}>
      <div className="grain-overlay" />
      <div className="wrap">
        <nav aria-label="Breadcrumb" className="crumbs">
          <Link href="/">Home</Link>
          {crumbs.map((c) => (
            <span key={c.label} style={{ display: "contents" }}>
              <span aria-hidden="true">/</span>
              {c.href ? <Link href={c.href}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}
            </span>
          ))}
        </nav>
        <div className={aside ? "phero-grid" : ""}>
          <div>
            <h1 className="ptitle">{title}</h1>
            {lead ? <p className="lead">{lead}</p> : null}
            {children}
          </div>
          {aside}
        </div>
      </div>
    </section>
  );
}

export function CredStrip({ compact = false }: { compact?: boolean }) {
  const list = compact ? credentials.slice(0, 4) : credentials.slice(0, 6);
  const icons = ["award", "doc", "lock", "check", "doc", "users"];
  return (
    <div className="cred-strip" aria-label="Certifications and registrations">
      {list.map((c, i) => (
        <div className="cred" key={c.short}>
          <Tile name={icons[i]} tone={i === 0 ? "red" : "soft"} />
          <div><strong>{c.short}</strong><span>{c.ref}</span></div>
        </div>
      ))}
    </div>
  );
}

export function SecHead({ eyebrow, title, aside, center = false, id }: { eyebrow?: string; title: ReactNode; aside?: ReactNode; center?: boolean; id?: string }) {
  return (
    <div className={`sec-head${center ? " center" : ""}`}>
      <div>
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        <h2 className="h2" id={id}>{title}</h2>
      </div>
      {aside ? <div className="muted">{aside}</div> : null}
    </div>
  );
}

export function QuoteLink({ item, label = "Request a quote" }: { item: string; label?: string }) {
  return (
    <Link className="quote-link" href={`/contact?item=${encodeURIComponent(item)}`}>
      {label} <span style={{ width: 14 }}><Icon name="arrow" /></span>
    </Link>
  );
}

export function Confirm({ children }: { children: ReactNode }) {
  return <p className="note"><b>To confirm</b><span>{children}</span></p>;
}
