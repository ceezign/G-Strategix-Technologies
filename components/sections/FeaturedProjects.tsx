import { featuredProjects } from "@/data/projects";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";

/** Shows projects marked `featured: true` in data/projects.ts. Hidden if there are none. */
export function FeaturedProjects() {
  const items = featuredProjects();
  if (items.length === 0) return null;
  return (
    <section className="bg-surface py-16 sm:py-20">
      <div className="container-page">
        <SectionHeading eyebrow="Projects" title="Selected work" text="A few of the applications built by G-Strategix. Each one has a live demo." />
        <ul className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {items.map((p) => (<li key={p.slug}><ProjectCard project={p} division={p.divisions[0]} /></li>))}
        </ul>
        <div className="mt-8"><ButtonLink href="/projects" variant="secondary">View all projects</ButtonLink></div>
      </div>
    </section>
  );
}
