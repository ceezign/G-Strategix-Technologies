import { Breadcrumbs } from "./Breadcrumbs";

type Props = { eyebrow?: string; title: string; text?: string; crumbs: { label: string; href?: string }[]; badge?: string; children?: React.ReactNode };

export function PageHero({ eyebrow, title, text, crumbs, badge, children }: Props) {
  return (
    <section className="bg-navy-950 text-white">
      <div className="container-page py-14 sm:py-20">
        <Breadcrumbs items={crumbs} onDark />
        {badge && (<span className="mb-4 inline-block rounded-full border border-cyan px-3 py-1 text-xs font-bold tracking-[0.15em] text-cyan">{badge}</span>)}
        {eyebrow && <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-cyan">{eyebrow}</p>}
        <h1 className="max-w-3xl text-4xl font-extrabold leading-[1.1] sm:text-5xl">{title}</h1>
        {text && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-300">{text}</p>}
        {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
      </div>
    </section>
  );
}
