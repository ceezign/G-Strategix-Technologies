import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function Intro() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="container-page grid gap-8 lg:grid-cols-2 lg:gap-16">
        <SectionHeading eyebrow="Who we are" title="Technology should make business easier." />
        <Reveal className="space-y-4 text-lg leading-relaxed text-muted">
          <p>Technology is an essential part of how businesses operate, communicate, grow and compete.</p>
          <p>G-Strategix helps businesses and individuals access practical technology solutions, from IT support and digital development to security systems and technology supplies.</p>
          <p>We focus on understanding the need first, recommending the right solution and delivering work that is reliable, useful and built around the client&apos;s requirements.</p>
        </Reveal>
      </div>
    </section>
  );
}
