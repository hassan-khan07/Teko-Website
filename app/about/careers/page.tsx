import { OriginalPage } from "@/components/Original";
export const metadata = { title: "People and Talent", description: "We know that talented, energetic individuals are the key to our success." };
export default function Careers() {
  return <OriginalPage src="people-and-talent" crumbs={[{ href: "/about", label: "About" }]} chip="users" quote="Careers" related={[{ href: "/about", label: "About Us" }, { href: "/about/company", label: "Corporate" }, { href: "/contact", label: "Contact Us" }]} relatedTitle="Company" />;
}
