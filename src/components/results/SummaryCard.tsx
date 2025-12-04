import * as React from "react";

export interface SummaryCardProps {
  summary?: string | null;
}

/**
 * Displays an overall textual assessment of the code analysis.
 *
 * @param props - Component props
 * @param props.summary - Summary text describing the overall code quality and findings
 */
export function SummaryCard({ summary }: SummaryCardProps) {
  if (!summary) {
    return (
      <div className="rounded-md border border-dashed border-bg-tertiary bg-bg-primary/60 px-sm py-xs text-xs text-[color:var(--foreground)]/70">
        No summary available yet.
      </div>
    );
  }

  return (
    <article className="rounded-md border border-bg-tertiary bg-bg-primary/80 px-sm py-xs text-xs">
      <h3 className="mb-1 text-xs font-semibold uppercase tracking-wide text-[color:var(--foreground)]">
        Summary
      </h3>
      <p className="text-[11px] leading-snug text-[color:var(--foreground)]/85 whitespace-pre-wrap">
        {summary}
      </p>
    </article>
  );
}

export default SummaryCard;


