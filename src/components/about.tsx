"use client";

import { MotionSection } from "./motion-wrapper";
import { SectionHeading } from "./section-heading";
import { GlassCard } from "./glass-card";
import { aboutText, education, skills } from "@/lib/data";

export function About() {
  return (
    <section id="about" className="py-24 md:py-32 px-6">
      <div className="max-w-content mx-auto">
        <MotionSection>
          <SectionHeading label="About" title="A bit about me" />
        </MotionSection>

        <div className="grid md:grid-cols-[1fr_auto] gap-12 items-start">
          <div className="space-y-8">
            <MotionSection delay={0.1}>
              <p className="text-muted/75 text-lg leading-relaxed max-w-2xl">
                {aboutText}
              </p>
            </MotionSection>

            <MotionSection delay={0.15}>
              <GlassCard className="p-5 max-w-2xl inline-flex flex-col gap-1" hover={false}>
                <p className="text-[11px] font-mono text-accent/60 tracking-[0.15em] uppercase">
                  Education
                </p>
                <p className="text-foreground text-sm font-medium">
                  {education.degree}
                </p>
                <p className="text-muted/55 text-sm">
                  {education.school} &middot; GPA: {education.gpa} &middot;{" "}
                  Focus: {education.focus} &middot; {education.period}
                </p>
              </GlassCard>
            </MotionSection>
          </div>

          <MotionSection delay={0.2}>
            <GlassCard className="p-6 md:p-8 min-w-[200px]" hover={false}>
              <ul className="space-y-5">
                {Object.entries(skills).map(([label, items]) => (
                  <li key={label}>
                    <p className="text-[11px] font-mono text-accent/60 tracking-[0.15em] uppercase mb-1.5">
                      {label}
                    </p>
                    <p className="text-foreground/80 text-sm leading-relaxed">
                      {items.join(", ")}
                    </p>
                  </li>
                ))}
              </ul>
            </GlassCard>
          </MotionSection>
        </div>
      </div>
    </section>
  );
}
