import { Briefcase, MapPin, Calendar } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { experiences } from "@/data/portfolioData";

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="section-y bg-[var(--color-surface)]/40">
      <div className="container-page flex flex-col gap-12">
        <SectionHeading
          eyebrow="Internship Experience"
          title="Where I've learned to ship."
        />
        <div id="experience-heading" className="sr-only">Internship experience</div>

        <ol className="relative flex flex-col gap-8 md:pl-8">
          <span
            aria-hidden
            className="pointer-events-none absolute left-3 top-2 hidden h-[calc(100%-1rem)] w-px bg-border md:block"
          />
          {experiences.map((exp, i) => (
            <li key={`${exp.company}-${i}`} className="relative">
              <span
                aria-hidden
                className="absolute -left-8 top-6 hidden h-3 w-3 rounded-full border-2 border-background bg-[var(--color-primary)] md:block"
                style={{ left: "-1.375rem" }}
              />
              <article className="card-surface card-hover flex flex-col gap-4 p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--color-accent-foreground)]">
                      <Briefcase className="h-3.5 w-3.5" aria-hidden />
                      {exp.role}
                    </div>
                    <h3 className="mt-1 font-display text-xl font-semibold text-foreground">
                      {exp.company}
                    </h3>
                  </div>
                  <div className="flex flex-col items-start gap-1 text-xs text-muted-foreground sm:items-end">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5" aria-hidden /> {exp.date}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5" aria-hidden /> {exp.location}
                    </span>
                  </div>
                </div>
                <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
                  {exp.details.map((d) => (
                    <li key={d} className="flex gap-2">
                      <span
                        aria-hidden
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--color-primary)]"
                      />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
