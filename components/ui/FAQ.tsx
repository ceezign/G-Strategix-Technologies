export function FAQ({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-line rounded-xl border border-line bg-white">
      {items.map((it) => (
        <details key={it.q} className="group p-5 [&_summary::-webkit-details-marker]:hidden">
          <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 font-semibold text-navy-900">
            {it.q}
            <span aria-hidden="true" className="text-xl text-cyan-600 transition-transform group-open:rotate-45">+</span>
          </summary>
          <p className="mt-2 leading-relaxed text-muted">{it.a}</p>
        </details>
      ))}
    </div>
  );
}
