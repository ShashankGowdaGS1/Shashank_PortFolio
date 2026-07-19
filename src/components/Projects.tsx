import { ArrowUpRight, Github } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { projects } from "@/data/portfolioData";

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-heading" className="section-y">
      <div className="container-page flex flex-col gap-12">
        <SectionHeading
          eyebrow="Featured Projects"
          title="Selected work I'm proud of."
          description="A focused set of frontend, full-stack and AI-integrated projects built with modern tools."
        />
        <div id="projects-heading" className="sr-only">Featured projects</div>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {projects.map((p) => (
            <article
              key={p.number}
              className="card-surface card-hover group flex flex-col overflow-hidden"
            >
              <div className={`relative h-40 bg-gradient-to-br ${p.accent}`} aria-hidden>
                <div className="absolute inset-0 bg-[linear-gradient(120deg,transparent_40%,color-mix(in_oklab,var(--color-primary)_8%,transparent))]" />
                <div className="absolute inset-4 flex flex-col justify-between">
                  <span className="font-mono text-xs font-semibold tracking-wider text-[var(--color-accent-foreground)]">
                    PROJECT / {p.number}
                  </span>
                  <div className="flex items-end justify-between">
                    <span className="font-display text-xl font-semibold text-foreground/90">
                      {p.tagline}
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex flex-1 flex-col gap-4 p-6">
                <div>
                  <h3 className="font-display text-xl font-semibold text-foreground">
                    {p.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {p.description}
                  </p>
                </div>
                <ul className="flex flex-col gap-1.5 text-sm text-muted-foreground">
                  {p.contributions.slice(0, 3).map((c) => (
                    <li key={c} className="flex gap-2">
                      <span
                        aria-hidden
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--color-primary)]"
                      />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
                <ul className="flex flex-wrap gap-1.5">
                  {p.tech.map((t) => (
                    <li
                      key={t}
                      className="rounded-md border border-border bg-background px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex items-center gap-3 border-t border-border pt-4 text-sm">
                  {p.github && (
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-medium text-foreground hover:text-[var(--color-primary)]"
                      aria-label={`${p.name} on GitHub`}
                    >
                      <Github className="h-4 w-4" aria-hidden /> Code
                    </a>
                  )}
                  <span
                    className="inline-flex items-center gap-1.5 text-muted-foreground"
                    title="Live demo not yet available"
                  >
                    <ArrowUpRight className="h-4 w-4" aria-hidden /> Live demo — coming soon
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
