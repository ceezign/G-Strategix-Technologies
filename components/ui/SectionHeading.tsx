import { cn } from "@/lib/utils";

type Props = { eyebrow?: string; title: string; text?: string; onDark?: boolean; center?: boolean; as?: "h1" | "h2" };

export function SectionHeading({ eyebrow, title, text, onDark, center, as: Tag = "h2" }: Props) {
  return (
    <div className={cn("max-w-2xl", center && "mx-auto text-center")}>
      {eyebrow && (<p className={cn("mb-3 text-xs font-semibold uppercase tracking-[0.2em]", onDark ? "text-cyan" : "text-navy-800")}>{eyebrow}</p>)}
      <Tag className={cn("text-3xl font-bold leading-tight sm:text-4xl", onDark ? "text-white" : "text-navy-900")}>{title}</Tag>
      {text && <p className={cn("mt-4 text-base leading-relaxed sm:text-lg", onDark ? "text-slate-300" : "text-muted")}>{text}</p>}
    </div>
  );
}
