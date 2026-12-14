import { ButtonLink } from "@/components/ui/Button";
import { ClipboardCheck } from "lucide-react";

export function HealthCheckBanner() {
  return (
    <section className="bg-surface py-14">
      <div className="container-page">
        <div className="flex flex-col gap-6 rounded-2xl border border-line bg-white p-8 shadow-card md:flex-row md:items-center md:justify-between">
          <div className="flex gap-5">
            <span className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-navy-900 text-cyan sm:flex"><ClipboardCheck className="h-6 w-6" aria-hidden="true" /></span>
            <div>
              <h2 className="text-2xl font-bold text-navy-900">How healthy is your business technology?</h2>
              <p className="mt-2 max-w-xl text-muted">Answer 8 quick questions about security, network, data and support. You get an indicative score and a sensible place to start. Nothing is stored.</p>
            </div>
          </div>
          <ButtonLink href="/tech-health-check" variant="secondary">Take the Tech Health Check</ButtonLink>
        </div>
      </div>
    </section>
  );
}
