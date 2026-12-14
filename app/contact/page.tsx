import { Suspense } from "react";
import { MapPin, MessageCircle, Phone, Mail, Globe } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { ContactForm } from "@/components/forms/ContactForm";
import { ButtonLink } from "@/components/ui/Button";
import { FAQ } from "@/components/ui/FAQ";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { faqs } from "@/data/faq";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/seo";
import { whatsappLink, defaultWhatsappMessage } from "@/lib/whatsapp";

export const metadata = pageMeta("Contact", "Tell G-Strategix what you need: IT support, a digital solution, security technology or equipment. Call, WhatsApp or send an enquiry.", "/contact");

export default function ContactPage() {
  const socials = Object.entries(site.social).filter(([, url]) => url.trim());
  const hasDomain = !site.url.includes("localhost") && !site.url.includes("example.com");
  const ld = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <PageHero crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]} eyebrow="Contact" title="Let's talk about what you need." text="Whether you need IT support, a digital solution, security technology or equipment, tell us what you're looking for and we'll help you determine the next step." />
      <section className="bg-white py-16 sm:py-20">
        <div className="container-page grid gap-12 lg:grid-cols-[1.3fr_0.7fr]">
          <div>
            <h2 className="mb-6 text-2xl font-bold text-navy-900">Send an enquiry</h2>
            <Suspense fallback={<p className="text-muted">Loading form...</p>}><ContactForm /></Suspense>
          </div>
          <aside className="h-fit rounded-2xl bg-navy-950 p-8 text-white">
            <h2 className="text-xl font-bold">Contact details</h2>
            <ul className="mt-6 space-y-5 text-sm">
              <li className="flex gap-3"><Phone className="mt-0.5 h-5 w-5 text-cyan" aria-hidden="true" /><div><p className="font-semibold">Phone</p><a href={`tel:${site.phoneTel}`} className="block text-slate-300 hover:text-white">{site.phoneDisplay}</a><a href={`tel:${site.phone2Tel}`} className="block text-slate-300 hover:text-white">{site.phone2Display}</a></div></li>
              <li className="flex gap-3"><MessageCircle className="mt-0.5 h-5 w-5 text-cyan" aria-hidden="true" /><div><p className="font-semibold">WhatsApp</p><a href={whatsappLink(defaultWhatsappMessage)} target="_blank" rel="noopener noreferrer" className="text-slate-300 hover:text-white">{site.phoneDisplay}</a></div></li>
              {site.email && <li className="flex gap-3"><Mail className="mt-0.5 h-5 w-5 text-cyan" aria-hidden="true" /><div><p className="font-semibold">Email</p><a href={`mailto:${site.email}`} className="text-slate-300 hover:text-white">{site.email}</a></div></li>}
              <li className="flex gap-3"><MapPin className="mt-0.5 h-5 w-5 text-cyan" aria-hidden="true" /><div><p className="font-semibold">Location</p><p className="text-slate-300">{site.location}</p></div></li>
              {hasDomain && <li className="flex gap-3"><Globe className="mt-0.5 h-5 w-5 text-cyan" aria-hidden="true" /><div><p className="font-semibold">Website</p><p className="text-slate-300">{site.url.replace(/^https?:\/\//, "")}</p></div></li>}
            </ul>
            {socials.length > 0 && (
              <div className="mt-6 border-t border-white/10 pt-5">
                <p className="text-sm font-semibold">Follow us</p>
                <ul className="mt-3 flex flex-wrap gap-2 text-sm">
                  {socials.map(([name, url]) => (<li key={name}><a href={url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[40px] items-center rounded border border-white/20 px-3 text-slate-200 hover:bg-white/10">{name}</a></li>))}
                </ul>
              </div>
            )}
            <ButtonLink href={whatsappLink(defaultWhatsappMessage)} external className="mt-8 w-full">Chat with us on WhatsApp</ButtonLink>
          </aside>
        </div>
      </section>
      <section className="bg-surface py-16"><div className="container-page max-w-3xl"><SectionHeading title="Common questions" /><div className="mt-8"><FAQ items={faqs} /></div></div></section>
    </>
  );
}
