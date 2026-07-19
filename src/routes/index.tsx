import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import { Experience } from "@/components/Experience";
import { Education } from "@/components/Education";
import { Capabilities } from "@/components/Capabilities";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export const Route = createFileRoute("/")({
  component: HomePage,
  head: () => ({
    meta: [
      { title: "Shashank Gowda G S | React Developer Portfolio" },
      {
        name: "description",
        content:
          "Portfolio of Shashank Gowda G S, an Information Science and Engineering graduate specializing in React development, frontend engineering and AI-integrated web applications.",
      },
      { name: "theme-color", content: "#5B4FE9" },
      { property: "og:title", content: "Shashank Gowda G S | React Developer Portfolio" },
      {
        property: "og:description",
        content:
          "Portfolio of Shashank Gowda G S, an Information Science and Engineering graduate specializing in React development, frontend engineering and AI-integrated web applications.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Shashank Gowda G S | React Developer Portfolio" },
      {
        name: "twitter:description",
        content:
          "Portfolio of Shashank Gowda G S, an Information Science and Engineering graduate specializing in React development, frontend engineering and AI-integrated web applications.",
      },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Shashank Gowda G S",
          jobTitle: "React Frontend Developer",
          email: "mailto:shashankgowdags23082003@gmail.com",
          telephone: "+91-7975026414",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Hassan",
            addressRegion: "Karnataka",
            addressCountry: "IN",
          },
          url: "https://github.com/ShashankGowdaGS1",
          sameAs: [
            "https://github.com/ShashankGowdaGS1",
            "https://www.linkedin.com/in/shashank-gowda-g-s-7925722a5",
          ],
        }),
      },
    ],
  }),
});

function HomePage() {
  return (
    <div className="min-h-dvh bg-background text-foreground">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-primary focus:px-3 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Capabilities />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
