import type { Metadata } from "next";
import { OriginalPage } from "@/components/Original";
import { legacyPages, legacyBase } from "@/content/legacy";
import { getOriginal, tc, excerpt } from "@/lib/original";

const list = legacyPages.facilities;
const find = (slug: string) => list.find((p) => p.slug === slug)!;
export const dynamicParams = false;
export function generateStaticParams() { return list.map((p) => ({ slug: p.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const o = getOriginal(find((await params).slug).src);
  return { title: tc(o.title), description: excerpt(o, 155) };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const p = find((await params).slug);
  const related = list.filter((x) => x.slug !== p.slug).map((x) => ({ href: `${legacyBase.facilities}/${x.slug}`, label: tc(getOriginal(x.src).title) }));
  return <OriginalPage src={p.src} crumbs={[{ href: "/about", label: "About" }, { href: "/about/facilities", label: "Facilities" }]} related={related} relatedTitle="R&D centres & labs" photo={`facilities-${p.slug}`} chip="flask" />;
}
