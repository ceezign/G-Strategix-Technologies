import Link from "next/link";
import { ChevronRight } from "lucide-react";

export function Breadcrumbs({ items, onDark }: { items: { label: string; href?: string }[]; onDark?: boolean }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className={`flex flex-wrap items-center gap-1 text-sm ${onDark ? "text-slate-300" : "text-muted"}`}>
        {items.map((it, i) => (
          <li key={it.label} className="flex items-center gap-1">
            {i > 0 && <ChevronRight className="h-4 w-4" aria-hidden="true" />}
            {it.href ? (<Link href={it.href} className="hover:underline">{it.label}</Link>) : (<span aria-current="page" className={onDark ? "text-white" : "text-navy-900"}>{it.label}</span>)}
          </li>
        ))}
      </ol>
    </nav>
  );
}
