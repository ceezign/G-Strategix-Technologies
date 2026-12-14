import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { divisions } from "@/data/services";
import { DivisionIcon } from "@/components/ui/Icons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function Divisions({ title = "Five divisions. One connected partner.", text }: { title?: string; text?: string }) {
  return (
    <section className="bg-surface py-16 sm:py-20" aria-labelledby="divisions-heading">
      <div className="container-page">
        <div id="divisions-heading">
          <SectionHeading eyebrow="Our divisions" title={title} text={text ?? "Each division focuses on a part of your technology. Together they give you one coordinated point of contact."} />
        </div>
        <ul className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {divisions.map((d, i) => (
            <li key={d.slug} className="flex">
              <Reveal delay={i * 0.05} className="flex w-full">
                <article className="flex w-full flex-col rounded-xl border border-line bg-white p-6 shadow-card transition hover:-translate-y-0.5 hover:border-cyan">
                  <div className="flex items-start justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-navy-900 text-cyan"><DivisionIcon name={d.icon} className="h-5 w-5" /></span>
                    {d.status === "future" && (<span className="rounded-full border border-line px-2.5 py-1 text-[10px] font-bold tracking-wider text-muted">COMING IN A FUTURE PHASE</span>)}
                    {d.badge && (<span className="rounded-full bg-cyan/15 px-2.5 py-1 text-[10px] font-bold tracking-wider text-navy-900">{d.badge}</span>)}
                  </div>
                  <h3 className="mt-5 text-xl font-bold text-navy-900">{d.code}</h3>
                  <p className="text-xs font-semibold uppercase tracking-[0.15em] text-muted">{d.name}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{d.description}</p>
                  <ul className="mt-4 space-y-1.5 text-sm text-ink">
                    {d.services.slice(0, 4).map((s) => (<li key={s} className="flex gap-2"><span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-sm bg-cyan" />{s}</li>))}
                  </ul>
                  <Link href={`/services/${d.slug}`} className="mt-6 inline-flex min-h-[44px] items-center gap-2 pt-1 text-sm font-semibold text-navy-900 underline-offset-4 hover:underline">
                    {d.cardCta} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </article>
              </Reveal>
            </li>
          ))}
          <li className="flex">
            <div className="flex w-full flex-col justify-between rounded-xl bg-navy-950 p-6 text-white">
              <div>
                <h3 className="text-xl font-bold">Not sure where to start?</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">Tell us what you are trying to achieve and we will point you to the right division, or take the quick Tech Health Check.</p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/contact" className="inline-flex min-h-[44px] items-center rounded-lg bg-cyan px-4 text-sm font-semibold text-navy-950 hover:bg-white">Discuss a project</Link>
                <Link href="/tech-health-check" className="inline-flex min-h-[44px] items-center rounded-lg border border-white/30 px-4 text-sm font-semibold hover:bg-white/10">Health Check</Link>
              </div>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}
