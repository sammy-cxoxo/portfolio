import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPosts, getBlogPost } from "@/lib/blog-data";
import { BlogPostContent } from "@/components/blog-post-content";

interface Props {
  params: { slug: string };
}

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const post = getBlogPost(params.slug);
  if (!post) return { title: "Post Not Found" };

  return {
    title: `${post.title} | Samriddhi Chowdhury`,
    description: post.excerpt,
  };
}

export default function BlogPostPage({ params }: Props) {
  const post = getBlogPost(params.slug);
  if (!post) notFound();

  const currentIndex = blogPosts.findIndex((p) => p.slug === post.slug);
  const prevPost =
    currentIndex < blogPosts.length - 1 ? blogPosts[currentIndex + 1] : null;
  const nextPost = currentIndex > 0 ? blogPosts[currentIndex - 1] : null;

  return (
    <article className="pt-32 pb-24 px-6">
      <div className="max-w-[720px] mx-auto">
        {/* Back link */}
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-muted/50 text-sm mb-12 transition-colors duration-200 hover:text-foreground"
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
          Back to Blog
        </Link>

        {/* Post header */}
        <header className="mb-12">
          <span className="inline-block px-3 py-1 text-[11px] font-mono text-accent/60 bg-accent/[0.06] rounded-full mb-4">
            {post.category}
          </span>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight leading-tight mb-4">
            {post.title}
          </h1>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted/50">
            <time dateTime={post.dateISO}>{post.date}</time>
            <span aria-hidden="true">&middot;</span>
            <span>{post.readTime}</span>
          </div>
        </header>

        {/* Post body */}
        <BlogPostContent content={post.content} />

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mt-12 pt-8 border-t border-separator">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-0.5 text-[11px] font-mono text-muted/40 bg-tag rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Prev / Next nav */}
        {(prevPost || nextPost) && (
          <nav className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-12">
            {prevPost ? (
              <Link
                href={`/blog/${prevPost.slug}`}
                className="group glass-panel glass-panel-hover rounded-xl p-5"
              >
                <span className="text-[11px] text-muted/40">Previous</span>
                <p className="text-sm font-medium text-foreground mt-1 group-hover:text-accent transition-colors duration-200">
                  {prevPost.title}
                </p>
              </Link>
            ) : (
              <div />
            )}
            {nextPost ? (
              <Link
                href={`/blog/${nextPost.slug}`}
                className="group glass-panel glass-panel-hover rounded-xl p-5 text-right"
              >
                <span className="text-[11px] text-muted/40">Next</span>
                <p className="text-sm font-medium text-foreground mt-1 group-hover:text-accent transition-colors duration-200">
                  {nextPost.title}
                </p>
              </Link>
            ) : (
              <div />
            )}
          </nav>
        )}
      </div>
    </article>
  );
}
