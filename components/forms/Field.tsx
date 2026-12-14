import { cn } from "@/lib/utils";

export const inputCls =
  "block w-full min-h-[44px] rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-base text-ink placeholder:text-slate-400 focus:border-cyan-600 aria-[invalid=true]:border-red-600";

export function Field({ id, label, optional, error, hint, children }: { id: string; label: string; optional?: boolean; error?: string; hint?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-navy-900">
        {label}
        {optional && <span className="ml-1 font-normal text-muted">(optional)</span>}
      </label>
      {children}
      {hint && !error && <p id={`${id}-hint`} className="mt-1 text-xs text-muted">{hint}</p>}
      {error && <p id={`${id}-error`} role="alert" className="mt-1 text-sm font-medium text-red-700">{error}</p>}
    </div>
  );
}

export function FormMessage({ tone, children }: { tone: "success" | "error" | "info"; children: React.ReactNode }) {
  return (
    <div role={tone === "error" ? "alert" : "status"} className={cn("rounded-lg border p-4 text-sm", tone === "success" && "border-green-300 bg-green-50 text-green-900", tone === "error" && "border-red-300 bg-red-50 text-red-900", tone === "info" && "border-cyan-600/40 bg-cyan/10 text-navy-900")}>
      {children}
    </div>
  );
}
