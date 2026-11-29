import Link from "next/link";
import { sectors } from "@/content/sectors";
import { company } from "@/content/company";
import { Chip, Icon } from "./Icons";

export function Footer() {
  return (
    <>
      <section className="cta-big" aria-labelledby="cta-title">
        <div className="blob" style={{ width: 720, height: 520, left: -240, top: 40, background: "radial-gradient(closest-side, rgba(60,80,170,.32), rgba(60,80,170,0))" }} />
        <div className="blob" style={{ width: 760, height: 560, right: -260, bottom: -220, background: "radial-gradient(closest-side, rgba(238,1,2,.75), rgba(238,1,2,0))" }} />
        <div className="wrap" style={{ textAlign: "center" }}>
          <p className="eyebrow" style={{ marginBottom: 22 }}>{company.footerTitle}</p>
          <h2 id="cta-title" className="display">
            From Factory <Chip name="factory" tone="ink" r={-6} /> to <span className="accent">Site</span> <Chip name="truck" tone="red" r={5} />
          </h2>
          <p className="lead" style={{ maxWidth: 560, margin: "26px auto 0" }}>We manage everything: Sourcing, Shipping, Customs, and Delivery</p>
          <div className="hero-ctas" style={{ marginTop: 32 }}>
            <Link className="btn btn-primary" href="/contact">Request a quote <span className="arr" style={{ width: 16 }}><Icon name="arrow" /></span></Link>
            <a className="btn btn-ghost" href={`https://wa.me/${company.whatsapp}`}>WhatsApp us</a>
          </div>
        </div>
      </section>
      <footer className="footer">
        <div className="wrap">
          <div className="fcols">
            <div>
              <img src="/teko-logo.png" alt="TEKO Engineering & Scientific Solutions. Precision. Engineering. Integrity." width={240} height={89} style={{ width: 240, height: "auto" }} />
              <p className="muted" style={{ marginTop: 16, fontSize: 14.5, maxWidth: 300 }}>{company.formerTagline}. Since {company.founded}.</p>
              <address style={{ fontStyle: "normal", marginTop: 16, fontSize: 14, color: "var(--ink-2)", lineHeight: 1.7 }}>
                {company.address.map((l) => <span key={l} style={{ display: "block" }}>{l}</span>)}
                <a href={`tel:${company.phones[0].replace(/\s/g, "")}`}>{company.phones[0]}</a> · <a href={`mailto:${company.email}`}>{company.email}</a>
              </address>
            </div>
            <div>
              <h4>Sectors</h4>
              <ul>{sectors.map((s) => <li key={s.slug}><Link href={`/sectors/${s.slug}`}>{s.short}</Link></li>)}</ul>
            </div>
            <div>
              <h4>Offer</h4>
              <ul>
                <li><Link href="/products">Product catalogue</Link></li>
                <li><Link href="/products/materials">Steel &amp; alloys</Link></li>
                <li><Link href="/services">Services</Link></li>
                <li><Link href="/sourcing-logistics">Sourcing &amp; logistics</Link></li>
                <li><Link href="/projects">Projects</Link></li>
              </ul>
            </div>
            <div>
              <h4>Company</h4>
              <ul>
                <li><Link href="/about">About Us</Link></li>
                <li><Link href="/about/group">Group companies</Link></li>
                <li><Link href="/about/facilities">Facilities</Link></li>
                <li><Link href="/about/company">Corporate</Link></li>
                <li><Link href="/about/careers">People and Talent</Link></li>
                <li><Link href="/news">News &amp; insights</Link></li>
              </ul>
            </div>
            <div>
              <h4>Get in touch</h4>
              <ul>
                <li><Link href="/contact">Request a quote</Link></li>
                <li><a href={`https://wa.me/${company.whatsapp}`}>WhatsApp</a></li>
                <li><a href="https://www.linkedin.com/search/results/all/?keywords=Teko%20Global%20Vision%20Group">LinkedIn</a></li>
                <li><span style={{ color: "var(--ink-2)" }}>WeChat: {company.wechat}</span></li>
              </ul>
            </div>
          </div>
          <div className="fbottom">
            <span>© 2026 {company.name} ({company.legal}). ISO 9001:2015 · PEC Licence 46198 · SPD security cleared</span>
            <span><Link href="/privacy">Privacy</Link> · <Link href="/terms">Terms</Link> · <Link href="/sitemap">Sitemap</Link></span>
          </div>
        </div>
      </footer>
    </>
  );
}
