import Image from "next/image";
import { TypewriterCycle } from "./typewriter-cycle";

const heroPhrase = [
  "Software Engineer & AI Security",
  "Building Intelligent Defense Systems",
  "ML Engineer × Cybersecurity",
  "Turning AI into Armor",
] as const;

export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center px-6 overflow-hidden"
    >
      {/* Animated background layer (CSS-only) */}
      <div className="hero-bg" aria-hidden="true" />

      <div className="max-w-content mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center relative z-10">
        {/* Left column — identity + CTAs */}
        <div>
          {/* Greeting */}
          <p
            className="text-lg md:text-xl text-muted/60 font-light mb-2 hero-enter"
            style={{ animationDelay: "0s" }}
          >
            Hi! I&apos;m
          </p>

          {/* Name — visual focus */}
          <h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[0.95] mb-6 hero-enter"
            style={{ animationDelay: "0.1s" }}
          >
            <span className="hero-name-gradient">
              Samriddhi
              <br />
              Chowdhury
            </span>
          </h1>

          {/* Typewriter tagline — cycles through phrases */}
          <p
            className="font-mono text-base md:text-lg mb-6 hero-fade"
            style={{ animationDelay: "0.35s" }}
          >
            <TypewriterCycle phrases={heroPhrase} />
          </p>

          {/* Supporting paragraph */}
          <p
            className="text-muted/50 text-base md:text-lg leading-relaxed max-w-lg mb-10 hero-enter"
            style={{ animationDelay: "0.5s" }}
          >
            Engineer at the intersection of AI and cybersecurity who is building
            systems that detect threats, defend data, and ship to production.
          </p>

          {/* CTAs */}
          <div
            className="flex flex-wrap gap-4 hero-enter"
            style={{ animationDelay: "0.6s" }}
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm font-medium transition-all duration-200 bg-accent/90 text-white hover:bg-accent"
              style={{
                boxShadow:
                  "0 2px 16px var(--cta-accent-shadow), 0 1px 3px var(--cta-dark-shadow)",
              }}
            >
              View Projects
              <ArrowDown />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm font-medium text-muted/70 border border-separator transition-colors duration-200 hover:text-foreground"
            >
              Get in Touch
            </a>
          </div>
        </div>

        {/* Right column — profile picture */}
        <div
          className="hidden lg:flex justify-center hero-enter"
          style={{ animationDelay: "0.3s" }}
        >
          <div className="relative w-[52rem] h-[52rem] xl:w-[64rem] xl:h-[64rem]">
            <Image
              src="/profile.webp"
              alt="Samriddhi Chowdhury"
              fill
              sizes="(min-width: 1280px) 1024px, 832px"
              className="object-contain"
            />
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 hero-fade"
        style={{ animationDelay: "1.2s" }}
        aria-hidden="true"
      >
        <div
          className="w-5 h-8 rounded-full border flex items-start justify-center p-1.5 scroll-indicator"
          style={{ borderColor: "var(--scroll-border)" }}
        >
          <div
            className="w-0.5 h-1.5 rounded-full"
            style={{ background: "var(--scroll-dot)" }}
          />
        </div>
      </div>
    </section>
  );
}

function ArrowDown() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 5v14M19 12l-7 7-7-7" />
    </svg>
  );
}
