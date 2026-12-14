"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { mainNav } from "@/data/navigation";
import { divisions } from "@/data/services";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setServicesOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const active = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-navy-950/95 backdrop-blur">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-white focus:px-3 focus:py-2 focus:text-navy-900">Skip to content</a>
      <div className="container-page flex h-16 items-center justify-between">
        <Logo onDark size={36} />

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {mainNav.map((item) =>
            item.label === "Services" ? (
              <div key={item.href} className="relative" onMouseEnter={() => setServicesOpen(true)} onMouseLeave={() => setServicesOpen(false)}>
                <Link
                  href={item.href}
                  className={cn("inline-flex min-h-[44px] items-center gap-1 rounded-md px-3 text-sm font-medium text-slate-200 hover:text-white", active(item.href) && "text-cyan")}
                  aria-haspopup="true"
                  aria-expanded={servicesOpen}
                  onFocus={() => setServicesOpen(true)}
                >
                  {item.label}
                  <ChevronDown className="h-4 w-4" aria-hidden="true" />
                </Link>
                {servicesOpen && (
                  <div className="absolute left-0 top-full w-72 pt-2" onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setServicesOpen(false); }}>
                    <ul className="rounded-xl border border-white/10 bg-navy-900 p-2 shadow-xl">
                      {divisions.map((d) => (
                        <li key={d.slug}>
                          <Link href={`/services/${d.slug}`} className="block rounded-lg px-3 py-2 hover:bg-white/10">
                            <span className="text-sm font-semibold text-white">{d.code}</span>
                            <span className="block text-xs text-slate-300">{d.name}{d.status === "future" ? " (future)" : ""}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ) : (
              <Link key={item.href} href={item.href} aria-current={active(item.href) ? "page" : undefined} className={cn("inline-flex min-h-[44px] items-center rounded-md px-3 text-sm font-medium text-slate-200 hover:text-white", active(item.href) && "text-cyan")}>
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <div className="flex items-center gap-2">
          <ButtonLink href="/contact" className="hidden !py-2 sm:inline-flex">Discuss a Project</ButtonLink>
          <button type="button" className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-white hover:bg-white/10 lg:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen((v) => !v)}>
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-white/10 bg-navy-950 lg:hidden">
          <nav aria-label="Mobile" className="container-page flex flex-col py-4">
            {mainNav.map((item) => (
              <div key={item.href}>
                <Link href={item.href} className={cn("flex min-h-[48px] items-center text-base font-medium text-slate-100", active(item.href) && "text-cyan")}>{item.label}</Link>
                {item.label === "Services" && (
                  <ul className="mb-2 ml-3 border-l border-white/15 pl-4">
                    {divisions.map((d) => (
                      <li key={d.slug}>
                        <Link href={`/services/${d.slug}`} className="flex min-h-[44px] items-center text-sm text-slate-300">{d.code} <span className="ml-2 text-xs text-slate-400">{d.name}</span></Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
            <ButtonLink href="/contact" className="mt-3">Discuss a Project</ButtonLink>
          </nav>
        </div>
      )}
    </header>
  );
}
