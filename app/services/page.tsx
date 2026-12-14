import { PageHero } from "@/components/ui/PageHero";
import { Divisions } from "@/components/sections/Divisions";
import { ServiceSelector } from "@/components/sections/ServiceSelector";
import { CTASection } from "@/components/sections/CTASection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { packages } from "@/data/services";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Services", "IT support, digital and software solutions, security systems and technology supplies from G-Strategix, through one coordinated approach.", "/services");

export default function ServicesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
        eyebrow="Our services"
        title="Technology solutions for every stage of your business."
        text="From keeping your systems running to building digital solutions, securing your premises and sourcing the technology you need, G-Strategix brings multiple technology services together through one coordinated approach."
      />
      <Divisions title="Our five divisions" text="G-IT, G-Digital and G-Secure are available now. G-Supply and G-Power are available on enquiry." />
      <ServiceSelector />
      <section className="bg-surface py-16 sm:py-20">
        <div className="container-page">
          <SectionHeading eyebrow="Bundles" title="Common ways clients combine our services" text="These are starting points, not fixed products. We scope and quote each requirement individually." />
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {packages.map((p) => (
              <li key={p.name} className="rounded-xl border border-line bg-white p-6">
                <h3 className="font-bold text-navy-900">{p.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CTASection />
    </>
  );
}
