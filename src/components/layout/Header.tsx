import Link from "next/link";
import { Code2, Github } from "lucide-react";

/**
 * Application header component with logo and GitHub link.
 * Features:
 * - Logo on the left with CodeLens branding
 * - GitHub link on the right
 * - Responsive design that stacks on small screens
 */
export function Header() {
  return (
    <header className="w-full border-b border-bg-tertiary bg-bg-secondary/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-md py-sm sm:px-lg">
        {/* Logo / brand */}
        <Link
          href="/"
          className="flex items-center gap-2 text-sm sm:text-base transition-colors duration-150 hover:text-accent-primary"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-bg-tertiary text-accent-primary transition-transform duration-150 group-hover:-translate-y-px">
            <Code2 className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="font-semibold tracking-tight">CodeLens</span>
        </Link>

        {/* Right-side actions */}
        <div className="flex items-center gap-2">
          <Link
            href="https://github.com/aryamohammadi/codelens"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-md border border-bg-tertiary bg-bg-primary px-sm py-xs text-xs font-medium text-foreground/80 transition-colors transition-transform duration-150 hover:-translate-y-[1px] hover:border-accent-primary hover:text-accent-primary"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">View on GitHub</span>
            <span className="sm:hidden">GitHub</span>
          </Link>
        </div>
      </div>
    </header>
  );
}

export default Header;


