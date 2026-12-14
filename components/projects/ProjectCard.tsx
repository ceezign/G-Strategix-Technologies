import Image from "next/image";
import { ExternalLink } from "lucide-react";
import type { Project, DivisionSlug } from "@/data/projects";
import { divisions } from "@/data/services";
import { DivisionIcon } from "@/components/ui/Icons";
import { ButtonLink } from "@/components/ui/Button";

type Props = { project: Project; division: DivisionSlug };

/** A project (with demo) or a "typical work" card. Shows the screenshot if one is set, otherwise an icon placeholder. */
export function ProjectCard({ project, division }: Props) {
  const d = divisions.find((x) => x.slug === division)!;
  const shot = project.screenshots?.[0];
  const typical = project.type === "typical";
  const enquiryHref = `/contact?service=${encodeURIComponent(d.code)}&need=${encodeURIComponent(`I would like to enquire about: ${project.title}.`)}`;
  const isDemoSlow = project.link?.includes("onrender.com");

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border border-line bg-white shadow-card">
      <div className="relative aspect-[16/9] w-full bg-navy-950">
        {shot ? (
          <Image src={shot.src} alt={shot.alt} fill sizes="(min-width:1024px) 360px, (min-width:768px) 50vw, 100vw" className="object-cover" />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-navy-950 to-navy-800">
            <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-navy-900 text-cyan ring-1 ring-cyan/40">
              <DivisionIcon name={d.icon} className="h-8 w-8" />
            </span>
          </div>
        )}
        <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-bold tracking-wider text-navy-900">
          {typical ? "TYPICAL WORK" : "PROJECT"}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-bold text-navy-900">{project.title}</h3>
        <p className="mt-2 text-muted">{project.summary}</p>
        {project.role && <p className="mt-3 text-sm text-ink">{project.role}</p>}
        {project.technologies && (
          <ul className="mt-4 flex flex-wrap gap-2">
            {project.technologies.map((t) => (<li key={t} className="rounded-full bg-surface px-3 py-1 text-xs font-medium text-navy-900">{t}</li>))}
          </ul>
        )}
        <details className="mt-4 border-t border-line pt-3">
          <summary className="min-h-[44px] cursor-pointer font-semibold text-navy-900">{typical ? "How we handle it" : "Problem, solution and features"}</summary>
          <div className="space-y-3 pt-2 text-sm text-muted">
            <p><span className="font-semibold text-ink">{typical ? "Typical situation: " : "Problem: "}</span>{project.problem}</p>
            <p><span className="font-semibold text-ink">{typical ? "What we do: " : "Solution: "}</span>{project.solution}</p>
            <ul className="list-disc space-y-1 pl-5">{project.features.map((f) => (<li key={f}>{f}</li>))}</ul>
          </div>
        </details>
        <div className="mt-auto pt-5">
          {project.link && (
            <>
              <ButtonLink href={project.link} external variant="secondary" className="w-full sm:w-auto">View live demo <ExternalLink className="h-4 w-4" aria-hidden="true" /></ButtonLink>
              {isDemoSlow && <p className="mt-2 text-xs text-muted">Demo servers can take a short while to wake up.</p>}
            </>
          )}
          {typical && <ButtonLink href={enquiryHref} variant="ghost" className="w-full sm:w-auto">Enquire about this</ButtonLink>}
        </div>
      </div>
    </article>
  );
}
