import { company } from "@/content/company";
import { PageHero, Confirm } from "@/components/Blocks";
export const metadata = { title: "Terms of use" };
export default function Terms() {
  return (
    <>
      <PageHero crumbs={[{ label: "Terms of use" }]} title="Terms of use" lead="The terms that apply when you use this website." />
      <section className="sec wrap" style={{ paddingTop: 24 }}>
        <div className="prose">
          <Confirm>The old contact form asked visitors to agree to terms that did not exist. This draft fills that gap and needs legal review.</Confirm>
          <h2>Website content</h2><p>Information on this site describes the products and services Teko can source and is provided for general guidance. Specifications, availability and prices are confirmed only in a written quotation.</p>
          <h2>Quotations and orders</h2><p>Quotations are valid for the period stated on them. Orders are governed by the terms in the quotation or contract you sign with {company.legal}.</p>
          <h2>Trademarks</h2><p>Manufacturer names and trademarks belong to their owners and are used only to identify products.</p>
          <h2>Contact</h2><p>{company.email} · {company.phones[0]}</p>
        </div>
      </section>
    </>
  );
}
