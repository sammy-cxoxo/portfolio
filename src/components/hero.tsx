"use client";

import Image from "next/image";
import { motion } from "framer-motion";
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
      {/* Animated background layers (CSS-only) */}
      <div className="hero-bg" aria-hidden="true" />
      <div className="hero-matrix" aria-hidden="true" />
      <div className="hero-noise" aria-hidden="true" />

      <div className="max-w-content mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center relative z-10">
        {/* Left column — identity + CTAs */}
        <div>
          {/* Greeting */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-lg md:text-xl text-muted/60 font-light mb-2"
          >
            Hi! I&apos;m
          </motion.p>

          {/* Name — visual focus */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[0.95] mb-6"
          >
            <span className="hero-name-gradient">
              Samriddhi
              <br />
              Chowdhury
            </span>
          </motion.h1>

          {/* Typewriter tagline — cycles through phrases */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3, delay: 0.35 }}
            className="font-mono text-base md:text-lg mb-6"
          >
            <TypewriterCycle phrases={heroPhrase} />
          </motion.p>

          {/* Supporting paragraph */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.5 }}
            className="text-muted/50 text-base md:text-lg leading-relaxed max-w-lg mb-10"
          >
            Engineer at the intersection of AI and cybersecurity who is building
            systems that detect threats, defend data, and ship to production.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.6 }}
            className="flex flex-wrap gap-4"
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
          </motion.div>
        </div>

        {/* Right column — profile picture */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.3 }}
          className="hidden lg:flex justify-center"
        >
          <div className="relative w-[52rem] h-[52rem] xl:w-[64rem] xl:h-[64rem]">
            <Image
              src="/profile.png"
              alt="Samriddhi Chowdhury"
              fill
              className="object-contain"
              priority
            />
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
        aria-hidden="true"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-5 h-8 rounded-full border flex items-start justify-center p-1.5"
          style={{ borderColor: "var(--scroll-border)" }}
        >
          <div
            className="w-0.5 h-1.5 rounded-full"
            style={{ background: "var(--scroll-dot)" }}
          />
        </motion.div>
      </motion.div>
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
