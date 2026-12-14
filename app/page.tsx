import { Hero } from "@/components/sections/Hero";
import { Intro } from "@/components/sections/Intro";
import { Divisions } from "@/components/sections/Divisions";
import { Why } from "@/components/sections/Why";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { HowWeWork } from "@/components/sections/HowWeWork";
import { HealthCheckBanner } from "@/components/sections/HealthCheckBanner";
import { CTASection } from "@/components/sections/CTASection";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "G-Strategix | IT Support, Digital Solutions, Security and Technology Supplies",
  "Greatness Strategix Tech (G-Strategix) brings IT support, software development, CCTV and access control, and technology supplies together through one coordinated partner in Nigeria.",
  "/",
);

export default function Home() {
  return (
    <>
      <Hero />
      <Intro />
      <Divisions />
      <Why />
      <FeaturedProjects />
      <HowWeWork />
      <HealthCheckBanner />
      <CTASection />
    </>
  );
}
