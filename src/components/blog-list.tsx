"use client";

import Link from "next/link";
import { StaggerContainer, StaggerItem } from "./motion-wrapper";
import { GlassCard } from "./glass-card";
import type { BlogPost } from "@/lib/blog-data";

interface Props {
  posts: BlogPost[];
}

export function BlogListClient({ posts }: Props) {
  return (
    <StaggerContainer className="space-y-5">
      {posts.map((post) => (
        <StaggerItem key={post.slug}>
          <Link href={`/blog/${post.slug}`} className="block group">
            <GlassCard className="p-6 md:p-8">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-muted/50 mb-3">
                <span className="font-mono text-accent/60">{post.category}</span>
                <time dateTime={post.dateISO}>{post.date}</time>
                <span>{post.readTime}</span>
              </div>
              <h2 className="text-lg font-semibold text-foreground mb-2 group-hover:text-accent transition-colors duration-200">
                {post.title}
              </h2>
              <p className="text-muted/65 text-sm leading-relaxed mb-4">
                {post.excerpt}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-0.5 text-[11px] font-mono text-muted/40 bg-tag rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </GlassCard>
          </Link>
        </StaggerItem>
      ))}
    </StaggerContainer>
  );
}
