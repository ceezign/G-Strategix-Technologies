import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { articles, getArticle } from "@/data/resources";
import { PageHero } from "@/components/ui/PageHero";
import { CTASection } from "@/components/sections/CTASection";
import { pageMeta } from "@/lib/seo";
import { site } from "@/data/site";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return articles.map((a) => ({ slug: a.slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params; const a = getArticle(slug);
  return a ? pageMeta(a.title, a.excerpt, `/resources/${a.slug}`) : {};
}

export default async function Article({ params }: Props) {
  const { slug } = await params; const a = getArticle(slug);
  if (!a) notFound();
  const ld = { "@context": "https://schema.org", "@type": "Article", headline: a.title, datePublished: a.date, author: { "@type": "Organization", name: site.legalName } };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <PageHero crumbs={[{ label: "Home", href: "/" }, { label: "Resources", href: "/resources" }, { label: "Guide" }]} title={a.title} text={a.readTime} />
      <article className="bg-white py-14"><div className="container-page max-w-3xl space-y-5 text-lg leading-relaxed text-ink">
        {a.body.map((b, i) => (<div key={i}>{b.h && <h2 className="mb-2 mt-4 text-2xl font-bold text-navy-900">{b.h}</h2>}<p>{b.p}</p></div>))}
      </div></article>
      <CTASection />
    </>
  );
}
