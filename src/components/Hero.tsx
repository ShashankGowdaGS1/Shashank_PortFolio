import { ArrowRight, Download, Github, Linkedin, MapPin, Sparkles } from "lucide-react";
import { heroTechnologies, profile } from "@/data/portfolioData";

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-heading" className="relative overflow-hidden pt-10 md:pt-16">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -top-24 -z-10 h-[520px] bg-[radial-gradient(60%_60%_at_20%_10%,color-mix(in_oklab,var(--color-primary)_18%,transparent),transparent_70%)]"
      />
      <div className="container-page grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        <div className="reveal flex flex-col gap-7">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--color-success)] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--color-success)]" />
            </span>
            Available for software development opportunities
          </span>

          <h1
            id="hero-heading"
            className="font-display text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl"
          >
            Building responsive web applications and{" "}
            <span className="bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-secondary)] bg-clip-text text-transparent">
              AI-powered digital experiences.
            </span>
          </h1>

          <p className="max-w-[65ch] text-base leading-relaxed text-muted-foreground md:text-lg">
            I'm {profile.name}, an Information Science and Engineering graduate focused on React
            development, modern frontend engineering and AI-integrated applications. I enjoy
            turning ideas into responsive, usable and production-ready digital products.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition-all hover:opacity-90"
            >
              View My Projects
              <ArrowRight className="h-4 w-4" aria-hidden />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
            >
              Contact Me
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-sm text-muted-foreground">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 hover:text-foreground"
            >
              <Github className="h-4 w-4" aria-hidden /> GitHub
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 hover:text-foreground"
            >
              <Linkedin className="h-4 w-4" aria-hidden /> LinkedIn
            </a>
            <a
              href={profile.resume}
              download
              className="inline-flex items-center gap-2 hover:text-foreground"
            >
              <Download className="h-4 w-4" aria-hidden /> Download Résumé
            </a>
          </div>

          <div className="mt-2 flex flex-wrap items-center gap-2 border-t border-border pt-6">
            <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Stack
            </span>
            <ul className="flex flex-wrap gap-2">
              {heroTechnologies.map((t) => (
                <li
                  key={t}
                  className="rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-foreground"
                >
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="reveal relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="relative">
            <div
              aria-hidden
              className="absolute -inset-6 -z-10 rounded-[2rem] bg-gradient-to-br from-[color-mix(in_oklab,var(--color-primary)_25%,transparent)] via-transparent to-[color-mix(in_oklab,var(--color-secondary)_20%,transparent)] blur-2xl"
            />
            <div className="card-surface overflow-hidden rounded-3xl p-3">
              <div className="relative overflow-hidden rounded-2xl bg-muted">
                <img
                  src={profile.portrait}
                  alt="Portrait of Shashank Gowda G S"
                  width={768}
                  height={960}
                  loading="eager"
                  decoding="async"
                  className="aspect-[4/5] h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="card-surface absolute -bottom-6 -left-4 hidden max-w-[220px] rounded-2xl p-4 sm:block md:-left-8">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 grid h-8 w-8 place-items-center rounded-lg bg-primary-soft text-[var(--color-accent-foreground)]">
                  <Sparkles className="h-4 w-4" aria-hidden />
                </span>
                <div>
                  <p className="text-xs font-semibold text-foreground">{profile.degree}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">CGPA: {profile.cgpa}</p>
                  <p className="mt-0.5 inline-flex items-center gap-1 text-xs text-muted-foreground">
                    <MapPin className="h-3 w-3" aria-hidden /> Hassan, Karnataka
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
