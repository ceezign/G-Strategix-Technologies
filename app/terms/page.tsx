import { PageHero } from "@/components/ui/PageHero";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Terms", "Terms of use for the G-Strategix website.", "/terms");

export default function Page() {
  return (
    <>
      <PageHero crumbs={[{ label: "Home", href: "/" }, { label: "Terms" }]} title="Website terms" text="Template: to be reviewed by a qualified lawyer before launch." />
      <section className="bg-white py-14"><div className="container-page max-w-3xl space-y-5 leading-relaxed text-ink">
        <p>This website is provided by Greatness Strategix Tech (&quot;G-Strategix&quot;) for general information about our services.</p>
        <h2 className="text-xl font-bold text-navy-900">Information</h2>
        <p>We aim to keep information accurate, but it may change. Descriptions of services are not offers. Services, prices and timelines are agreed in a written quotation or agreement for each project.</p>
        <h2 className="text-xl font-bold text-navy-900">Services on enquiry</h2>
        <p>Services marked as available on enquiry, such as G-Supply and G-Power, are assessed and quoted individually. Some work is delivered together with specialist partners, coordinated by G-Strategix.</p>
        <h2 className="text-xl font-bold text-navy-900">Self-check tools</h2>
        <p>The Tech Health Check gives an indicative result only. It is not a technical audit or professional advice.</p>
        <h2 className="text-xl font-bold text-navy-900">Intellectual property</h2>
        <p>The G-Strategix name, logo and website content belong to Greatness Strategix Tech. Please do not copy or reuse them without permission.</p>
        <h2 className="text-xl font-bold text-navy-900">Governing law</h2>
        <p>These terms are governed by the laws of the Federal Republic of Nigeria.</p>
      </div></section>
    </>
  );
}
