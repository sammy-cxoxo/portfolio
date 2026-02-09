import type { Metadata } from "next";
import Link from "next/link";
import { blogPosts } from "@/lib/blog-data";
import { BlogListClient } from "@/components/blog-list";

export const metadata: Metadata = {
  title: "Blog | Samriddhi Chowdhury",
  description:
    "Thoughts on AI, cybersecurity, building software, and my journey as a developer.",
};

export default function BlogPage() {
  return (
    <>
      <header className="pt-32 pb-16 px-6">
        <div className="max-w-content mx-auto">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-muted text-sm mb-8 transition-colors duration-200 hover:text-foreground"
          >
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
              <path d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Home
          </Link>

          <p className="text-accent font-mono text-sm tracking-wider uppercase mb-3">
            Blog
          </p>
          <h1 className="text-3xl md:text-4xl font-semibold text-foreground tracking-tight mb-4">
            Writing & Thinking
          </h1>
          <p className="text-muted text-lg max-w-xl">
            Notes on AI security, building software, and things I&apos;m learning along the
            way.
          </p>
        </div>
      </header>

      <main className="pb-24 px-6">
        <div className="max-w-content mx-auto">
          <BlogListClient posts={blogPosts} />
        </div>
      </main>
    </>
  );
}
