import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { articles } from "@/data/resources";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Resources", "Practical guides on office networks, CCTV, websites and business email from G-Strategix.", "/resources");

export default function ResourcesPage() {
  return (
    <>
      <PageHero crumbs={[{ label: "Home", href: "/" }, { label: "Resources" }]} eyebrow="Resources" title="Practical technology guidance." text="Short, plain-language guides for business owners." />
      <section className="bg-white py-16"><div className="container-page">
        <ul className="grid gap-5 md:grid-cols-3">
          {articles.map((a) => (
            <li key={a.slug}>
              <Link href={`/resources/${a.slug}`} className="block h-full rounded-xl border border-line p-6 transition hover:border-cyan hover:shadow-card">
                <p className="text-xs font-semibold text-muted">{a.readTime}</p>
                <h2 className="mt-2 text-xl font-bold text-navy-900">{a.title}</h2>
                <p className="mt-3 text-muted">{a.excerpt}</p>
                <span className="mt-4 inline-block font-semibold text-navy-900 underline underline-offset-4">Read guide</span>
              </Link>
            </li>
          ))}
        </ul>
      </div></section>
    </>
  );
}
