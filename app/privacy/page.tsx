import { OriginalPage } from "@/components/Original";
import { Confirm } from "@/components/Blocks";
export const metadata = { title: "Privacy Policy" };
export default function Privacy() {
  return (
    <>
      <section className="wrap" style={{ paddingTop: 24 }}><Confirm>This is the old site&apos;s privacy policy, carried over word for word as requested. It reads as a generic template (it mentions e-commerce and advertising), so Teko&apos;s legal adviser should review it before launch.</Confirm></section>
      <OriginalPage src="privacy-policy" crumbs={[]} chip="lock" quote="Privacy question" related={[{ href: "/terms", label: "Terms of use" }, { href: "/contact", label: "Contact Us" }]} relatedTitle="Legal" />
    </>
  );
}
