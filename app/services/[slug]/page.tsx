import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { divisions, getDivision } from "@/data/services";
import { PageHero } from "@/components/ui/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CTASection } from "@/components/sections/CTASection";
import { DivisionIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { pageMeta } from "@/lib/seo";
import { whatsappLink } from "@/lib/whatsapp";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return divisions.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const d = getDivision(slug);
  if (!d) return {};
  return pageMeta(`${d.code} | ${d.name}`, d.description, `/services/${d.slug}`);
}

export default async function DivisionPage({ params }: Props) {
  const { slug } = await params;
  const d = getDivision(slug);
  if (!d) notFound();
  const future = d.status === "future";
  const contactHref = `/contact?service=${encodeURIComponent(d.code)}`;

  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: d.code }]}
        eyebrow={d.hero.eyebrow}
        badge={future ? "COMING IN A FUTURE PHASE" : d.badge}
        title={d.hero.headline}
        text={d.hero.intro}
      >
        <ButtonLink href={contactHref}>{future ? "Register interest" : d.badge ? "Make an enquiry" : "Discuss a project"}</ButtonLink>
        <ButtonLink href={whatsappLink(d.waMessage)} external variant="darkOutline">Chat on WhatsApp</ButtonLink>
      </PageHero>

      {d.note && (
        <div className={future ? "bg-cyan text-navy-950" : "bg-surface"}>
          <p className="container-page py-4 text-sm font-medium">{d.note}</p>
        </div>
      )}

      <section className="bg-white py-16 sm:py-20">
        <div className="container-page grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-navy-900 text-cyan"><DivisionIcon name={d.icon} className="h-6 w-6" /></span>
            <SectionHeading title={future ? "Planned services" : "Services included"} text={future ? "Listed to describe our plans. These are not currently offered." : undefined} />
            <ul className="mt-6 space-y-2">
              {d.services.map((s) => (<li key={s} className="flex gap-3 text-ink"><Check className="mt-0.5 h-5 w-5 shrink-0 text-cyan-600" aria-hidden="true" />{s}</li>))}
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-navy-900">{d.sectionsTitle}</h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {d.sections.map((s, i) => (
                <li key={s.title}>
                  <Reveal delay={i * 0.04}>
                    <article className="h-full rounded-xl border border-line bg-surface p-5">
                      <h3 className="font-bold text-navy-900">{s.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
                    </article>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-navy-950 py-16 text-white sm:py-20">
        <div className="container-page">
          <SectionHeading onDark title={d.benefitsTitle} />
          <ul className="mt-8 grid gap-6 md:grid-cols-3">
            {d.benefits.map((b) => (
              <li key={b.title} className="border-t-2 border-cyan pt-4">
                <h3 className="text-lg font-bold">{b.title}</h3>
                <p className="mt-2 text-slate-300">{b.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="container-page">
          <SectionHeading title={d.processTitle} />
          <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(170px,1fr))]">
            {d.process.map((p, i) => (
              <li key={p.title} className="rounded-xl border border-line p-5">
                <span className="font-brand text-3xl font-extrabold text-cyan-600">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-2 font-bold text-navy-900">{p.title}</h3>
                <p className="mt-1 text-sm text-muted">{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-surface py-12">
        <div className="container-page">
          <h2 className="text-lg font-bold text-navy-900">Other divisions</h2>
          <ul className="mt-4 flex flex-wrap gap-3">
            {divisions.filter((o) => o.slug !== d.slug).map((o) => (
              <li key={o.slug}><Link href={`/services/${o.slug}`} className="inline-flex min-h-[44px] items-center rounded-lg border border-line bg-white px-4 font-semibold text-navy-900 hover:border-cyan">{o.code}</Link></li>
            ))}
          </ul>
        </div>
      </section>

      <CTASection title={d.cta.title} text={d.cta.text} button={d.cta.button} message={d.waMessage} href={contactHref} />
    </>
  );
}
