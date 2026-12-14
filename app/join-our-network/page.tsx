import { PageHero } from "@/components/ui/PageHero";
import { PartnerForm } from "@/components/forms/PartnerForm";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Join Our Network", "Specialists in CCTV, networking, software, hardware and power: apply to work with G-Strategix as a specialist partner.", "/join-our-network");

export default function Page() {
  return (
    <>
      <PageHero crumbs={[{ label: "Home", href: "/" }, { label: "Join Our Network" }]} eyebrow="For specialists" title="Work with G-Strategix as a specialist partner." text="We work with carefully selected specialists where additional expertise, equipment or manpower is needed. If you do quality work, tell us about it." />
      <section className="bg-white py-16"><div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="space-y-4 text-muted">
          <h2 className="text-2xl font-bold text-navy-900">What we look for</h2>
          <ul className="list-disc space-y-2 pl-5"><li>Quality work you can show us</li><li>Reliability and clear communication</li><li>Relevant qualifications for your trade</li><li>Willingness to work to written standards and agreements</li></ul>
          <p>Applying does not guarantee work. Specialists are selected as projects require, usually after a small test job.</p>
        </div>
        <PartnerForm />
      </div></section>
    </>
  );
}
