import { PageHero } from "@/components/ui/PageHero";
import { HealthCheck } from "@/components/quiz/HealthCheck";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Tech Health Check", "A quick 8-question self-check of your business technology: security, network, data, devices, online presence and support.", "/tech-health-check");

export default function Page() {
  return (
    <>
      <PageHero crumbs={[{ label: "Home", href: "/" }, { label: "Tech Health Check" }]} eyebrow="Free self-check" title="How healthy is your business technology?" text="Answer 8 quick questions to see where your setup is strong and where to look first." />
      <section className="bg-surface py-12 sm:py-16"><div className="container-page max-w-3xl"><HealthCheck /></div></section>
    </>
  );
}
