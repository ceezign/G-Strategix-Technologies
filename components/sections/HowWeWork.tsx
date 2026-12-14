import { howWeWork } from "@/data/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function HowWeWork() {
  return (
    <section className="bg-navy-950 py-16 text-white sm:py-20">
      <div className="container-page">
        <SectionHeading onDark eyebrow="How we work" title="A simple way of working." />
        <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {howWeWork.map((s, i) => (
            <li key={s.n}>
              <Reveal delay={i * 0.06}>
                <div>
                  <p className="font-brand text-4xl font-extrabold text-cyan">{s.n}</p>
                  <div className="my-3 h-px bg-white/20" />
                  <h3 className="text-lg font-bold">{s.title}</h3>
                  <p className="mt-2 leading-relaxed text-slate-300">{s.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
