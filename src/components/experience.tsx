"use client";

import { StaggerContainer, StaggerItem } from "./motion-wrapper";
import { MotionSection } from "./motion-wrapper";
import { SectionHeading } from "./section-heading";
import { experiences } from "@/lib/data";

export function Experience() {
  return (
    <section id="experience" className="py-24 md:py-32 px-6">
      <div className="max-w-content mx-auto">
        <MotionSection>
          <SectionHeading label="Experience" title="Where I've worked" />
        </MotionSection>

        <StaggerContainer className="relative">
          {/* Timeline line — gradient fade */}
          <div
            className="absolute left-[7px] md:left-[11px] top-3 bottom-3 w-px"
            style={{
              background:
                "linear-gradient(to bottom, var(--timeline-accent), var(--timeline-fade) 50%, transparent)",
            }}
            aria-hidden="true"
          />

          <div className="space-y-14">
            {experiences.map((exp) => (
              <StaggerItem key={`${exp.company}-${exp.period}`}>
                <div className="relative pl-8 md:pl-12">
                  {/* Timeline dot */}
                  <div
                    className="absolute left-0 md:left-1 top-[7px] w-[15px] h-[15px] md:w-[23px] md:h-[23px] flex items-center justify-center"
                    aria-hidden="true"
                  >
                    <div className="w-[5px] h-[5px] rounded-full bg-accent/50" />
                  </div>

                  <div className="space-y-1.5">
                    <p className="text-[11px] font-mono text-muted/50 tracking-wider">
                      {exp.period}
                    </p>
                    <h3 className="text-base font-semibold text-accent/70">
                      {exp.company}
                    </h3>
                    <p className="text-foreground text-sm">
                      {exp.role}
                      <span className="text-muted/40"> &middot; {exp.location}</span>
                    </p>
                    <p className="text-muted/65 text-sm leading-relaxed pt-1 max-w-2xl">
                      {exp.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {exp.tech.map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-0.5 text-[11px] font-mono text-muted/45 bg-tag rounded-full"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </div>
        </StaggerContainer>
      </div>
    </section>
  );
}
