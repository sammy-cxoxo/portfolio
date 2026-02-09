"use client";

import { MotionSection } from "./motion-wrapper";
import type { ContentBlock } from "@/lib/blog-data";

interface Props {
  content: ContentBlock[];
}

export function BlogPostContent({ content }: Props) {
  return (
    <MotionSection>
      <div className="space-y-6">
        {content.map((block, i) => {
          switch (block.type) {
            case "lead":
              return (
                <p
                  key={i}
                  className="text-foreground text-lg leading-relaxed font-medium"
                >
                  {block.text}
                </p>
              );
            case "heading":
              return (
                <h2
                  key={i}
                  className="text-xl font-semibold text-foreground pt-4"
                >
                  {block.text}
                </h2>
              );
            case "subheading":
              return (
                <h3
                  key={i}
                  className="text-base font-semibold text-foreground pt-2"
                >
                  {block.text}
                </h3>
              );
            case "paragraph":
              return (
                <p key={i} className="text-muted leading-relaxed">
                  {block.text}
                </p>
              );
            case "list":
              return (
                <ul
                  key={i}
                  className="space-y-3 pl-5 list-disc marker:text-accent/40"
                >
                  {block.items.map((item, j) => {
                    const colonIndex = item.indexOf(":");
                    if (colonIndex > 0 && colonIndex < 40) {
                      return (
                        <li key={j} className="text-muted leading-relaxed">
                          <strong className="text-foreground">
                            {item.slice(0, colonIndex + 1)}
                          </strong>
                          {item.slice(colonIndex + 1)}
                        </li>
                      );
                    }
                    return (
                      <li key={j} className="text-muted leading-relaxed">
                        {item}
                      </li>
                    );
                  })}
                </ul>
              );
            default:
              return null;
          }
        })}
      </div>
    </MotionSection>
  );
}
