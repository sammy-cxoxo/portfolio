"use client";

import { MotionSection } from "./motion-wrapper";
import { SectionHeading } from "./section-heading";
import { GlassCard } from "./glass-card";
import { AnimatedTerminal } from "./animated-terminal";
import { siteConfig } from "@/lib/data";

export function Contact() {
  return (
    <section id="contact" className="py-24 md:py-32 px-6">
      <div className="max-w-content mx-auto">
        <MotionSection>
          <SectionHeading label="Contact" title="Let's work together" />
        </MotionSection>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <MotionSection delay={0.1}>
            <GlassCard className="p-8 md:p-12" hover={false}>
              <p className="text-muted/70 text-lg leading-relaxed mb-10">
                I&apos;m always open to new opportunities, collaborations, or
                just a good conversation. Feel free to reach out.
              </p>

              <a
                href={`mailto:${siteConfig.email}`}
                className="inline-flex items-center gap-3 px-6 py-3 rounded-xl text-sm font-medium text-white bg-accent/90 transition-all duration-200 hover:bg-accent"
                style={{
                  boxShadow:
                    "0 2px 16px var(--cta-accent-shadow), 0 1px 3px var(--cta-dark-shadow)",
                }}
              >
                <MailIcon />
                {siteConfig.email}
              </a>

              <div className="flex items-center gap-5 mt-10 pt-8 border-t border-separator">
                <SocialLink
                  href={siteConfig.socials.github}
                  label="GitHub"
                  icon={<GithubIcon />}
                />
                <SocialLink
                  href={siteConfig.socials.linkedin}
                  label="LinkedIn"
                  icon={<LinkedInIcon />}
                />
              </div>
            </GlassCard>
          </MotionSection>

          {/* macOS Terminal window */}
          <MotionSection delay={0.2}>
            <div
              className="rounded-[10px] overflow-hidden"
              aria-label="Animated terminal demo"
              style={{
                background: "#1e1e1e",
                boxShadow:
                  "0 8px 40px rgba(0, 0, 0, 0.35), 0 2px 10px rgba(0, 0, 0, 0.2)",
              }}
            >
              {/* Title bar */}
              <div
                className="relative flex items-center px-3"
                style={{
                  background: "#2d2d2d",
                  borderBottom: "1px solid #3a3a3c",
                  height: 36,
                }}
              >
                <div className="flex items-center gap-2">
                  <span
                    className="w-3 h-3 rounded-full"
                    style={{ background: "#ff5f57" }}
                  />
                  <span
                    className="w-3 h-3 rounded-full"
                    style={{ background: "#febc2e" }}
                  />
                  <span
                    className="w-3 h-3 rounded-full"
                    style={{ background: "#28c840" }}
                  />
                </div>
                <span
                  className="absolute inset-x-0 text-center pointer-events-none select-none"
                  style={{
                    fontFamily:
                      '-apple-system, "SF Pro Text", system-ui, sans-serif',
                    fontSize: 13,
                    color: "#98989d",
                  }}
                >
                  poison-lens — bash
                </span>
              </div>

              {/* Terminal body */}
              <AnimatedTerminal />
            </div>
          </MotionSection>
        </div>
      </div>
    </section>
  );
}

function SocialLink({
  href,
  label,
  icon,
}: {
  href: string;
  label: string;
  icon: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-muted/40 transition-colors duration-200 hover:text-foreground"
      aria-label={label}
    >
      {icon}
    </a>
  );
}

function MailIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function GithubIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}
