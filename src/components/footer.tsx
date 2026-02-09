import { siteConfig } from "@/lib/data";

export function Footer() {
  return (
    <footer className="py-8 px-6 border-t border-separator-subtle">
      <div className="max-w-content mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-muted/40 text-xs">
          &copy; {new Date().getFullYear()} {siteConfig.name}
        </p>
        <p className="text-muted/25 text-xs">
          Next.js &middot; Tailwind CSS
        </p>
      </div>
    </footer>
  );
}
