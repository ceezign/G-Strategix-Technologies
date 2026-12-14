import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { CTASection } from "@/components/sections/CTASection";
import { DivisionIcon } from "@/components/ui/Icons";
import { divisions } from "@/data/services";
import { projectsFor, divisionIntros, type DivisionSlug } from "@/data/projects";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Projects", "Selected projects and typical work from G-Strategix across G-IT, G-Digital, G-Secure, G-Supply and G-Power.", "/projects");

const order: DivisionSlug[] = ["g-digital", "g-it", "g-secure", "g-supply", "g-power"];

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Projects" }]}
        eyebrow="Projects"
        title="Work that shows what we can build and support."
        text="Built projects with live demos, and the kind of work we handle in each division."
      />

      <nav aria-label="Project sections" className="sticky top-16 z-30 border-b border-line bg-white/95 backdrop-blur">
        <ul className="container-page flex gap-2 overflow-x-auto py-3">
          {order.map((slug) => {
            const d = divisions.find((x) => x.slug === slug)!;
            return (
              <li key={slug} className="shrink-0">
                <a href={`#${slug}`} className="inline-flex min-h-[40px] items-center rounded-full border border-line px-4 text-sm font-semibold text-navy-900 hover:border-cyan hover:bg-surface">{d.code}</a>
              </li>
            );
          })}
        </ul>
      </nav>

      {order.map((slug, i) => {
        const d = divisions.find((x) => x.slug === slug)!;
        const items = projectsFor(slug);
        const intro = divisionIntros[slug];
        return (
          <section key={slug} id={slug} className={`scroll-mt-32 py-14 sm:py-16 ${i % 2 === 0 ? "bg-white" : "bg-surface"}`}>
            <div className="container-page">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div className="max-w-2xl">
                  <span className="mb-3 flex h-11 w-11 items-center justify-center rounded-lg bg-navy-900 text-cyan"><DivisionIcon name={d.icon} className="h-5 w-5" /></span>
                  <h2 className="text-2xl font-bold text-navy-900 sm:text-3xl">{intro.title}</h2>
                  <p className="mt-2 text-muted">{intro.intro}</p>
                </div>
                <Link href={`/services/${d.slug}`} className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-navy-900 underline-offset-4 hover:underline">About {d.code} <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
              </div>
              <ul className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {items.map((p) => (<li key={`${slug}-${p.slug}`}><ProjectCard project={p} division={slug} /></li>))}
              </ul>
            </div>
          </section>
        );
      })}
      <CTASection title="Have a project in mind?" text="Tell us what you want to build, fix, supply or secure." />
    </>
  );
}
