# Shashank Gowda G S — Portfolio

A production-quality one-page React portfolio built with React 19, TypeScript, Tailwind CSS v4 and Vite (via TanStack Start).

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:8080 in your browser.

## Build

```bash
npm run build
```

The production build outputs to `.output/` and completes without errors.

## Preview production build

```bash
npm run preview
```

## Structure

```
src/
  components/       Navbar, Hero, About, Skills, Projects, Experience,
                    Education, Capabilities, Contact, Footer, ThemeToggle,
                    SectionHeading
  data/             portfolioData.ts (all content lives here)
  hooks/            useTheme.ts (light/dark theme, persisted)
  routes/           TanStack Router file-based routes
  styles.css        Tailwind v4 design tokens (light + dark)
  assets/           Portrait image and résumé PDF asset pointers
```

Content changes (skills, projects, experience, education) are made in
`src/data/portfolioData.ts` — no component code needs to change.

## Accessibility & performance

- Semantic HTML, single `<h1>`, labelled controls and ARIA where required
- Keyboard-accessible navigation and mobile menu, visible focus rings
- Respects `prefers-reduced-motion`
- Hero image loads eagerly; other images use `loading="lazy"`
- Fonts preconnected and swapped
