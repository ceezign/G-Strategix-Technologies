import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "darkOutline";
const styles: Record<Variant, string> = {
  primary: "bg-cyan text-navy-950 hover:bg-white hover:text-navy-950 font-semibold",
  secondary: "bg-navy-900 text-white hover:bg-navy-800 font-semibold",
  ghost: "text-navy-900 hover:bg-surface font-semibold border border-line",
  darkOutline: "border border-white/30 text-white hover:bg-white/10 font-semibold",
};

type Props = { href: string; variant?: Variant; external?: boolean; children: React.ReactNode; className?: string };

export function ButtonLink({ href, variant = "primary", external, children, className }: Props) {
  const cls = cn("inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm transition-colors", styles[variant], className);
  if (external) {
    return (<a href={href} className={cls} target="_blank" rel="noopener noreferrer">{children}</a>);
  }
  return (<Link href={href} className={cls}>{children}</Link>);
}

export function ButtonBase({ variant = "primary", className, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return (
    <button
      {...props}
      className={cn("inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm transition-colors disabled:cursor-not-allowed disabled:opacity-60", styles[variant], className)}
    />
  );
}
