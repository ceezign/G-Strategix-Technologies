import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

type Props = { onDark?: boolean; size?: number; showText?: boolean; className?: string; href?: string };

/** Uses the supplied G-Strategix mark files from /public/logo without modification. */
export function Logo({ onDark = false, size = 40, showText = true, className, href = "/" }: Props) {
  const src = onDark ? "/logo/g-mark-on-dark.svg" : "/logo/g-mark-color.svg";
  return (
    <Link href={href} className={cn("inline-flex items-center gap-3", className)} aria-label="G-Strategix home">
      <Image src={src} alt="" width={size} height={size} priority unoptimized />
      {showText && (
        <span className="flex flex-col leading-none">
          <span className={cn("font-brand text-lg font-extrabold tracking-[0.12em]", onDark ? "text-white" : "text-navy-900")}>G-STRATEGIX</span>
          <span className="mt-1 text-[9px] font-semibold tracking-[0.3em] text-cyan">GREATNESS STRATEGIX TECH</span>
        </span>
      )}
    </Link>
  );
}
