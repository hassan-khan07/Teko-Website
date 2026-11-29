import Link from "next/link";
import { sectors } from "@/content/sectors";
import { Icon, Tile } from "./Icons";

const tone: Record<string, string> = { sky: "sky", red: "red", paper: "teal", ink: "ink" };

export function Logo() {
  return (
    <Link href="/" className="brand" aria-label="TEKO Engineering & Scientific Solutions, home">
      <img src="/teko-lockup.png" alt="TEKO Engineering & Scientific Solutions" width={480} height={123} />
    </Link>
  );
}

const navScript = "(function(){var q=function(){return document.querySelectorAll('header details.dd')};document.addEventListener('toggle',function(e){var t=e.target;if(!t.matches||!t.matches('header details.dd')||!t.open)return;q().forEach(function(d){if(d!==t)d.open=false;});},true);document.addEventListener('click',function(e){q().forEach(function(d){if(d.open&&!d.contains(e.target))d.open=false;});});document.addEventListener('keydown',function(e){if(e.key==='Escape')q().forEach(function(d){d.open=false;});});})();";

export function Header() {
  return (
    <header className="header">
      <nav className="nav" aria-label="Main">
        <Logo />
        <ul className="nav-links">
          <li>
            <details className="dd" name="main-nav">
              <summary>Sectors <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg></summary>
              <div className="dd-panel">
                {sectors.map((s) => (
                  <Link key={s.slug} href={`/sectors/${s.slug}`}>
                    <Tile name={s.icon} tone={tone[s.tone]} />
                    <span><span className="t">{s.short}</span><span className="d">{s.groups.map((g) => g.title).slice(0, 3).join(", ")}</span></span>
                  </Link>
                ))}
                <Link href="/sectors" style={{ gridColumn: "1 / -1", display: "flex", justifyContent: "space-between", background: "var(--bg-soft)" }}>
                  <span className="t">All sectors and industries we serve</span><span style={{ width: 18 }}><Icon name="arrow" /></span>
                </Link>
              </div>
            </details>
          </li>
          <li><Link href="/products">Products</Link></li>
          <li><Link href="/services">Services</Link></li>
          <li><Link href="/sourcing-logistics">Sourcing &amp; Logistics</Link></li>
          <li><Link href="/projects">Projects</Link></li>
          <li>
            <details className="dd" name="main-nav">
              <summary>Company <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg></summary>
              <div className="dd-panel">
                <Link href="/about"><Tile name="award" /><span><span className="t">About Us</span><span className="d">Group structure, footprint, history</span></span></Link>
                <Link href="/about/group"><Tile name="globe" tone="sky" /><span><span className="t">Group companies</span><span className="d">Pakistan, China, Hong Kong</span></span></Link>
                <Link href="/about/facilities"><Tile name="factory" tone="ink" /><span><span className="t">Facilities</span><span className="d">Manufacturing, R&amp;D, laboratories</span></span></Link>
                <Link href="/about/company"><Tile name="layers" tone="teal" /><span><span className="t">Corporate</span><span className="d">Vision, mission, brands, quality</span></span></Link>
                <Link href="/news"><Tile name="news" tone="sky" /><span><span className="t">News &amp; insights</span><span className="d">Company news, articles, updates</span></span></Link>
                <Link href="/contact"><Tile name="pin" /><span><span className="t">Contact</span><span className="d">Islamabad head office</span></span></Link>
              </div>
            </details>
          </li>
        </ul>
        <div className="nav-cta">
          <Link className="btn btn-ghost btn-sm" href="/contact#details">Contact</Link>
          <Link className="btn btn-dark btn-sm" href="/contact">Request a quote</Link>
        </div>
        <details className="mobile menu-btn">
          <summary aria-label="Open menu"><span style={{ width: 20 }}><Icon name="menu" /></span></summary>
          <div className="mobile-panel">
            <div className="grp">Sectors</div>
            {sectors.map((s) => <Link className="sub" key={s.slug} href={`/sectors/${s.slug}`}>{s.name}</Link>)}
            <div className="grp">Explore</div>
            <Link href="/products">Products</Link>
            <Link href="/services">Services</Link>
            <Link href="/sourcing-logistics">Sourcing &amp; Logistics</Link>
            <Link href="/projects">Projects</Link>
            <div className="grp">Company</div>
            <Link href="/about">About Us</Link>
            <Link href="/about/group">Group companies</Link>
            <Link href="/about/facilities">Facilities</Link>
            <Link href="/about/company">Corporate</Link>
            <Link href="/about/careers">People and Talent</Link>
            <Link href="/news">News &amp; insights</Link>
            <div style={{ padding: 8 }}><Link className="btn btn-primary" style={{ width: "100%", color: "#fff" }} href="/contact">Request a quote</Link></div>
          </div>
        </details>
      </nav>
    <script data-keep dangerouslySetInnerHTML={{ __html: navScript }} />
    </header>
  );
}
