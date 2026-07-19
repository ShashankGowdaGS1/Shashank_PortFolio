import { SectionHeading } from "./SectionHeading";
import { aboutHighlights } from "@/data/portfolioData";

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="section-y">
      <div className="container-page grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
        <SectionHeading
          eyebrow="About"
          title="A serious early-career software engineer."
          description="Information Science and Engineering graduate with hands-on experience in frontend development, Python, prompt engineering and AI-integrated applications."
        />
        <div className="flex flex-col gap-6">
          <p className="max-w-[65ch] text-base leading-relaxed text-muted-foreground md:text-lg">
            I have developed responsive web applications using React, JavaScript, TypeScript,
            Tailwind CSS and modern development tools. My goal is to build scalable,
            high-performance and user-focused digital products while continuously improving as a
            software engineer.
          </p>

          <ul id="about-heading" className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {aboutHighlights.map((h) => (
              <li key={h.id} className="card-surface card-hover flex flex-col gap-2 p-5">
                <span className="font-mono text-xs font-semibold tracking-wider text-[var(--color-accent-foreground)]">
                  {h.id}
                </span>
                <h3 className="font-display text-lg font-semibold text-foreground">{h.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{h.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
