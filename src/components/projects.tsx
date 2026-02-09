"use client";

import { StaggerContainer, StaggerItem } from "./motion-wrapper";
import { MotionSection } from "./motion-wrapper";
import { SectionHeading } from "./section-heading";
import { GlassCard } from "./glass-card";
import { projects } from "@/lib/data";

export function Projects() {
  return (
    <section id="projects" className="py-24 md:py-32 px-6">
      <div className="max-w-content mx-auto">
        <MotionSection>
          <SectionHeading label="Projects" title="Selected work" />
        </MotionSection>

        <StaggerContainer className="grid sm:grid-cols-2 gap-5">
          {projects.map((project) => (
            <StaggerItem key={project.title}>
              <GlassCard className="p-6 md:p-8 h-full flex flex-col">
                <div className="flex items-start justify-between gap-4 mb-4">
                  <h3 className="text-lg font-semibold text-foreground">
                    {project.title}
                  </h3>
                  <div className="flex gap-3 shrink-0 pt-0.5">
                    {project.github && (
                      <a
                        href={project.github}
                        className="text-muted/40 transition-colors duration-200 hover:text-foreground"
                        aria-label={`${project.title} source code`}
                      >
                        <GithubIcon />
                      </a>
                    )}
                    {project.link && (
                      <a
                        href={project.link}
                        className="text-muted/40 transition-colors duration-200 hover:text-foreground"
                        aria-label={`${project.title} live demo`}
                      >
                        <ExternalLinkIcon />
                      </a>
                    )}
                  </div>
                </div>

                <p className="text-muted/70 text-sm leading-relaxed mb-6 flex-1">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-0.5 text-[11px] font-mono text-accent/60 bg-accent/[0.06] rounded-full"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </GlassCard>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}

function GithubIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

function ExternalLinkIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  );
}
