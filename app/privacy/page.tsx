import { PageHero } from "@/components/ui/PageHero";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Privacy", "How G-Strategix handles information you share through this website.", "/privacy");

export default function Page() {
  return (
    <>
      <PageHero crumbs={[{ label: "Home", href: "/" }, { label: "Privacy" }]} title="Privacy" text="Template: to be reviewed by a qualified lawyer before launch." />
      <section className="bg-white py-14"><div className="container-page max-w-3xl space-y-5 leading-relaxed text-ink">
        <p>{site.legalName} (&quot;G-Strategix&quot;) respects your privacy and aims to handle personal information in line with the Nigeria Data Protection Act 2023.</p>
        <h2 className="text-xl font-bold text-navy-900">What we collect</h2>
        <p>When you send an enquiry or partner application we receive the details you enter, such as your name, phone number, email address, company and message. When you message us on WhatsApp, WhatsApp&apos;s own terms and privacy policy also apply.</p>
        <h2 className="text-xl font-bold text-navy-900">Tech Health Check</h2>
        <p>The Tech Health Check runs in your browser. Your answers are not sent to us or stored unless you choose to send your result to us on WhatsApp.</p>
        <h2 className="text-xl font-bold text-navy-900">How we use it</h2>
        <p>We use your information to respond to your enquiry, provide quotations and services, and manage our business relationship with you. We do not sell your personal information.</p>
        <h2 className="text-xl font-bold text-navy-900">Sharing</h2>
        <p>We may share information with specialist partners only where needed to deliver a service you have asked for, and with service providers that help us run this website (for example hosting and email delivery).</p>
        <h2 className="text-xl font-bold text-navy-900">Your rights and contact</h2>
        <p>You may ask to access, correct or delete your information. Contact us on {site.phoneDisplay} or {site.phone2Display}{site.email ? ` or ${site.email}` : ""}.</p>
      </div></section>
    </>
  );
}
