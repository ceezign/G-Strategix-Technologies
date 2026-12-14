import { PageHero } from "@/components/ui/PageHero";
import { AboutVisual } from "@/components/sections/AboutVisual";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Why } from "@/components/sections/Why";
import { CTASection } from "@/components/sections/CTASection";
import { values } from "@/data/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("About Us", "Greatness Strategix Tech, known as G-Strategix, is a technology solutions brand bringing IT support, digital solutions, security and technology supplies together.", "/about");

export default function AboutPage() {
  return (
    <>
      <PageHero crumbs={[{ label: "Home", href: "/" }, { label: "About" }]} eyebrow="About us" title="Built around technology. Driven by greatness." />
      <section className="bg-white py-16 sm:py-20">
        <div className="container-page grid gap-8 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading title="Who we are" />
            <div className="mt-8"><AboutVisual /></div>
          </div>
          <div className="space-y-4 text-lg leading-relaxed text-muted">
            <p>Greatness Strategix Tech, known as G-Strategix, is a technology solutions brand built around the idea that businesses and individuals should have access to practical, dependable technology services.</p>
            <p>Our focus is bringing IT support, digital solutions, security and technology supplies together through a coordinated approach.</p>
            <p>We combine direct technical capability with trusted specialist partnerships where necessary to deliver solutions that meet real needs.</p>
          </div>
        </div>
      </section>
      <section className="bg-surface py-16 sm:py-20">
        <div className="container-page grid gap-6 md:grid-cols-2">
          <article className="rounded-2xl bg-navy-950 p-8 text-white">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan">Our mission</p>
            <p className="mt-4 text-2xl font-bold leading-snug">To deliver practical technology solutions that help businesses operate better, grow smarter and stay connected.</p>
          </article>
          <article className="rounded-2xl border border-line bg-white p-8">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-muted">Our vision</p>
            <p className="mt-4 text-2xl font-bold leading-snug text-navy-900">To become a trusted technology solutions partner for businesses and individuals across Africa and beyond.</p>
          </article>
        </div>
      </section>
      <section className="bg-white py-16 sm:py-20">
        <div className="container-page">
          <SectionHeading eyebrow="Our values" title="What guides our work." />
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((v) => (
              <li key={v.title} className="rounded-xl border border-line p-6">
                <h3 className="text-lg font-bold text-navy-900">{v.title}</h3>
                <p className="mt-2 text-muted">{v.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Why />
      <CTASection />
    </>
  );
}
