import { company } from "@/content/company";
import { PageHero, SecHead } from "@/components/Blocks";
import { Chip, Icon, Tile } from "@/components/Icons";

// Original teko.com.pk "Contact Us" page: copy and form fields verbatim.
export const metadata = { title: "Contact Us", description: company.contactIntro };

const prefill = `(function(){try{var q=new URLSearchParams(location.search);var i=q.get('item')||q.get('sector');if(i){var f=document.getElementById('subject');if(f)f.value=i;}}catch(e){}})();`;

export default function Contact() {
  return (
    <>
      <PageHero crumbs={[{ label: "Contact Us" }]} title={<>Contact <Chip name="chat" tone="red" r={-5} /> <span className="accent">Us</span></>} lead={company.contactIntro} />
      <section className="sec wrap" style={{ paddingTop: 24 }}>
        <div className="contact-grid">
          <form className="card form" style={{ padding: "clamp(20px,3vw,36px)" }} action="#" method="post" encType="multipart/form-data" aria-labelledby="form-title">
            <div className="full">
              <h2 className="h3" id="form-title">Contact Us</h2>
              <p className="muted" style={{ marginTop: 8 }}>{company.formIntro}</p>
            </div>
            <label className="field-l">Your Name *<input name="name" required autoComplete="given-name" className="input" /></label>
            <label className="field-l">Last Name<input name="lastname" autoComplete="family-name" className="input" /></label>
            <label className="field-l">Your email<input name="email" type="email" autoComplete="email" className="input" /></label>
            <label className="field-l">Contact Number<input name="phone" type="tel" autoComplete="tel" className="input" /></label>
            <label className="field-l full">Subject<input id="subject" name="subject" className="input" /></label>
            <label className="field-l full">Your message<textarea name="message" className="input" /></label>
            <label className="field-l full"><span>Upload file</span>
              <span className="drop"><span style={{ width: 22 }}><Icon name="upload" /></span><span>Choose files or drag them here</span><input type="file" name="files" multiple className="sr-only" /></span>
            </label>
            <label className="check full"><input type="checkbox" name="consent" required /> <span>Are you agree with our <a href="/terms">terms &amp; conditions</a>? If agree then click in the box. (required)</span></label>
            <div className="full"><button className="btn btn-primary" type="submit">Send <span className="arr" style={{ width: 16 }}><Icon name="arrow" /></span></button></div>
          </form>
          <aside id="details" style={{ display: "grid", gap: 12, scrollMarginTop: 100, alignContent: "start" }} aria-label="Contact details">
            {[
              ["pin", "ink", "Address", <address key="a" style={{ fontStyle: "normal" }}>{company.address.map((l) => <span key={l} style={{ display: "block" }}>{l}</span>)}</address>],
              ["chat", "teal", "Mob", <a key="m" href={`https://wa.me/${company.whatsapp}`}>{company.mobile}</a>],
              ["phone", "red", "Ph", <span key="p">{company.phones.map((p, i) => <span key={p}>{i ? ", " : ""}<a href={`tel:${p.replace(/[\s-]/g, "")}`}>{p}</a></span>)}</span>],
              ["doc", "soft", "Fax", <span key="f">{company.fax}</span>],
              ["mail", "sky", "Email", <a key="e" href={`mailto:${company.email}`}>{company.email}</a>],
              ["globe", "soft", "WeChat", <span key="w">{company.wechat}</span>],
              ["users", "soft", "LinkedIn", <span key="l">{company.linkedin}</span>],
            ].map(([i, t, h, body]) => (
              <div className="card" key={h as string} style={{ flexDirection: "row", gap: 16, padding: 18, alignItems: "center" }}>
                <Tile name={i as string} tone={t as string} />
                <div style={{ fontSize: 15 }}><b style={{ display: "block", marginBottom: 2 }}>{h as string}</b>{body}</div>
              </div>
            ))}
          </aside>
        </div>
      </section>
      <section className="sec-tight wrap" aria-labelledby="visit-title">
        <SecHead eyebrow="Islamabad" id="visit-title" title={<>Visit <span className="accent">Teko</span></>} />
        <div className="map" style={{ minHeight: 280, display: "grid", placeItems: "center" }}><div style={{ textAlign: "center" }}><Tile name="pin" tone="red" /><p style={{ marginTop: 10, fontWeight: 600 }}>Google Map embed</p><a className="btn btn-dark btn-sm" style={{ marginTop: 10 }} href="https://maps.google.com/?q=RCCI+Industrial+Area+Islamabad">Get directions</a></div></div>
      </section>
      <script data-keep dangerouslySetInnerHTML={{ __html: prefill }} />
    </>
  );
}
