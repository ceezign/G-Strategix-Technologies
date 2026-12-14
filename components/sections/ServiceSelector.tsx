import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { needs } from "@/data/services";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ServiceSelector() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="container-page">
        <SectionHeading eyebrow="How we can help" title="What do you need?" text="Choose the closest match. We'll take you to the enquiry form with it filled in." />
        <ul className="mt-10 grid gap-3 sm:grid-cols-2">
          {needs.map((n) => (
            <li key={n.label}>
              <Link href={`/contact?service=${encodeURIComponent(n.service)}&need=${encodeURIComponent(n.message)}`} className="flex min-h-[56px] items-center justify-between gap-4 rounded-xl border border-line bg-white px-5 py-3 font-medium text-navy-900 transition hover:border-cyan hover:bg-surface">
                {n.label}
                <ArrowRight className="h-4 w-4 shrink-0 text-cyan-600" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
