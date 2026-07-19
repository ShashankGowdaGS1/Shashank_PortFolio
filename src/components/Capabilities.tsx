import { Check } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { capabilities } from "@/data/portfolioData";

export function Capabilities() {
  return (
    <section id="capabilities" aria-labelledby="capabilities-heading" className="section-y bg-[var(--color-surface)]/40">
      <div className="container-page flex flex-col gap-12">
        <SectionHeading
          eyebrow="Capabilities"
          title="What I can now do."
          description="A practical snapshot of what I can contribute to a team from day one."
        />
        <div id="capabilities-heading" className="sr-only">Capabilities</div>
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((c) => (
            <li key={c.title} className="card-surface flex items-start gap-3 p-4">
              <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-primary-soft text-[var(--color-accent-foreground)]">
                <Check className="h-3.5 w-3.5" aria-hidden />
              </span>
              <div>
                <p className="text-sm font-semibold text-foreground">{c.title}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">{c.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
