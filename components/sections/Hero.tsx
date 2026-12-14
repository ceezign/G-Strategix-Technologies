import { ButtonLink } from "@/components/ui/Button";
import { HeroVisual } from "./HeroVisual";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy-950 text-white">
      <div className="container-page grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:py-24">
        <div>
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-cyan">TECHNOLOGY SOLUTIONS | NIGERIA</p>
          <h1 className="text-4xl font-extrabold leading-[1.08] sm:text-5xl lg:text-[3.4rem]">
            Technology that moves your business towards <span className="text-cyan">greatness.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">
            We bring IT infrastructure, digital development, security and technology supplies together to help businesses and individuals work smarter, operate confidently and grow.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/services">Explore Our Services</ButtonLink>
            <ButtonLink href="/contact" variant="darkOutline">Discuss a Project</ButtonLink>
          </div>
          <p className="mt-8 text-sm font-medium tracking-wide text-slate-400">
            G-IT <span className="mx-1 text-cyan">|</span> G-Digital <span className="mx-1 text-cyan">|</span> G-Secure <span className="mx-1 text-cyan">|</span> G-Supply <span className="mx-1 text-cyan">|</span> G-Power
          </p>
        </div>
        <div className="flex justify-center lg:justify-end"><HeroVisual /></div>
      </div>
    </section>
  );
}
