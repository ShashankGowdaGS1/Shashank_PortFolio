import { GraduationCap } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { education } from "@/data/portfolioData";

export function Education() {
  return (
    <section id="education" aria-labelledby="education-heading" className="section-y">
      <div className="container-page flex flex-col gap-12">
        <SectionHeading eyebrow="Education" title="Academic foundation." />
        <div id="education-heading" className="sr-only">Education</div>
        <ul className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {education.map((e) => (
            <li key={e.institution} className="card-surface card-hover flex flex-col gap-3 p-6">
              <span className="grid h-10 w-10 place-items-center rounded-lg bg-primary-soft text-[var(--color-accent-foreground)]">
                <GraduationCap className="h-5 w-5" aria-hidden />
              </span>
              <h3 className="font-display text-lg font-semibold text-foreground">
                {e.institution}
              </h3>
              <p className="text-sm text-muted-foreground">{e.qualification}</p>
              <div className="mt-2 flex flex-col gap-1 border-t border-border pt-3 text-xs text-muted-foreground">
                <span>{e.date}</span>
                <span className="font-semibold text-foreground">{e.score}</span>
                <span>{e.location}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
