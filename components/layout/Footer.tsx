import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { site } from "@/data/site";
import { mainNav, moreLinks, legalLinks } from "@/data/navigation";
import { divisions } from "@/data/services";
import { whatsappLink, defaultWhatsappMessage } from "@/lib/whatsapp";

export function Footer() {
  const socials = Object.entries(site.social).filter(([, url]) => url.trim());
  return (
    <footer className="bg-navy-950 text-slate-300">
      <div className="container-page grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo onDark size={40} />
          <p className="mt-4 text-sm font-semibold text-cyan">{site.tagline}</p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed">Greatness Strategix Tech brings IT support, digital solutions, security and technology supplies together through one coordinated approach.</p>
          {socials.length > 0 && (
            <ul className="mt-4 flex flex-wrap gap-3 text-sm">
              {socials.map(([name, url]) => (
                <li key={name}><a href={url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[40px] items-center rounded border border-white/20 px-3 hover:bg-white/10">{name}</a></li>
              ))}
            </ul>
          )}
        </div>

        <div>
          <h2 className="text-sm font-bold uppercase tracking-widest text-white">Company</h2>
          <ul className="mt-4 space-y-1 text-sm">
            {[...mainNav, ...moreLinks].map((l) => (<li key={l.href}><Link href={l.href} className="inline-flex min-h-[32px] items-center hover:text-white">{l.label}</Link></li>))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-bold uppercase tracking-widest text-white">Divisions</h2>
          <ul className="mt-4 space-y-1 text-sm">
            {divisions.map((d) => (
              <li key={d.slug}>
                <Link href={`/services/${d.slug}`} className="inline-flex min-h-[32px] items-center hover:text-white">{d.code}{d.status === "future" && <span className="ml-2 text-xs text-slate-400">(future)</span>}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-bold uppercase tracking-widest text-white">Contact</h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-center gap-2"><Phone className="h-4 w-4 text-cyan" aria-hidden="true" /><a href={`tel:${site.phoneTel}`} className="hover:text-white">{site.phoneDisplay}</a></li>
            <li className="flex items-center gap-2"><Phone className="h-4 w-4 text-cyan" aria-hidden="true" /><a href={`tel:${site.phone2Tel}`} className="hover:text-white">{site.phone2Display}</a></li>
            <li className="flex items-center gap-2"><MessageCircle className="h-4 w-4 text-cyan" aria-hidden="true" /><a href={whatsappLink(defaultWhatsappMessage)} target="_blank" rel="noopener noreferrer" className="hover:text-white">WhatsApp: {site.phoneDisplay}</a></li>
            {site.email && <li className="flex items-center gap-2"><Mail className="h-4 w-4 text-cyan" aria-hidden="true" /><a href={`mailto:${site.email}`} className="hover:text-white">{site.email}</a></li>}
            <li className="flex items-center gap-2"><MapPin className="h-4 w-4 text-cyan" aria-hidden="true" />{site.location}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-2 py-5 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Greatness Strategix Tech. All rights reserved.</p>
          <ul className="flex gap-4">{legalLinks.map((l) => (<li key={l.href}><Link href={l.href} className="hover:text-white">{l.label}</Link></li>))}</ul>
        </div>
      </div>
    </footer>
  );
}
