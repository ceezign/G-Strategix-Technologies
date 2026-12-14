import { Laptop, Code2, ShieldCheck, Package, Zap, type LucideProps } from "lucide-react";
import type { IconKey } from "@/data/services";

const map = { laptop: Laptop, code: Code2, shield: ShieldCheck, package: Package, zap: Zap };

export function DivisionIcon({ name, ...props }: { name: IconKey } & LucideProps) {
  const Icon = map[name];
  return <Icon aria-hidden="true" {...props} />;
}
