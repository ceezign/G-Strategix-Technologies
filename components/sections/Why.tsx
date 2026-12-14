import { why } from "@/data/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function Why() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="container-page">
        <SectionHeading eyebrow="Why choose us" title="Why G-Strategix?" />
        <ul className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {why.map((w, i) => (
            <li key={w.title}>
              <Reveal delay={i * 0.04}>
                <div className="border-t-2 border-cyan pt-4">
                  <h3 className="text-lg font-bold text-navy-900">{w.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{w.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
