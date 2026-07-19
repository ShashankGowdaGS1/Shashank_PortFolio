import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { profile } from "@/data/portfolioData";

export function Footer() {
  const year = new Date().getFullYear();
  const backToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  return (
    <footer className="border-t border-border bg-background">
      <div className="container-page flex flex-col gap-8 py-12 md:py-14">
        <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-[1.4fr_1fr_auto]">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-primary text-primary-foreground font-display text-sm font-bold">
                {profile.initials}
              </span>
              <span className="font-display text-base font-semibold text-foreground">
                {profile.name}
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              React Developer and Software Engineering Graduate.
            </p>
          </div>
          <ul className="flex flex-wrap gap-3">
            <li>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium text-foreground hover:bg-muted"
              >
                <Github className="h-3.5 w-3.5" aria-hidden /> GitHub
              </a>
            </li>
            <li>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium text-foreground hover:bg-muted"
              >
                <Linkedin className="h-3.5 w-3.5" aria-hidden /> LinkedIn
              </a>
            </li>
            <li>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium text-foreground hover:bg-muted"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden /> Email
              </a>
            </li>
          </ul>
          <button
            type="button"
            onClick={backToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-2 self-start rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium text-foreground hover:bg-muted md:self-end"
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden /> Back to top
          </button>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground">
          <p>© {year} {profile.name}. All rights reserved.</p>
          <p>Designed and developed with React and TypeScript.</p>
        </div>
      </div>
    </footer>
  );
}
