import { SectionHeading } from "./SectionHeading";
import { skillCategories } from "@/data/portfolioData";

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="section-y bg-[var(--color-surface)]/40">
      <div className="container-page flex flex-col gap-12">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Technologies I use to build."
          description="Technologies and tools I use to design, develop and improve digital products."
        />
        <div id="skills-heading" className="sr-only">Technical skills</div>
        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((cat) => (
            <li key={cat.title} className="card-surface card-hover flex flex-col gap-4 p-6">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-base font-semibold text-foreground">
                  {cat.title}
                </h3>
                <span className="font-mono text-xs text-muted-foreground">
                  {cat.items.length.toString().padStart(2, "0")}
                </span>
              </div>
              <ul className="flex flex-wrap gap-2">
                {cat.items.map((item) => (
                  <li
                    key={item.label}
                    className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-foreground"
                  >
                    {item.label}
                    {item.note && (
                      <span className="rounded-full bg-primary-soft px-1.5 py-0.5 text-[10px] font-semibold text-[var(--color-accent-foreground)]">
                        {item.note}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
