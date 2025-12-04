import * as React from "react";

export interface BugItem {
  line: number | null;
  title: string;
  description: string;
  codeFix?: string;
}

export interface BugsListProps {
  bugs: BugItem[];
}

/**
 * Renders a list of detected bugs with line numbers and suggested fixes.
 * Designed to be fed by an analysis step (e.g. OpenAI) but keeps the rendering purely presentational.
 *
 * @param props - Component props
 * @param props.bugs - Array of bug items to display
 */
export function BugsList({ bugs }: BugsListProps) {
  if (!bugs || bugs.length === 0) {
    return (
      <div className="rounded-md border border-dashed border-bg-tertiary bg-bg-primary/60 px-sm py-xs text-xs text-[color:var(--foreground)]/70">
        No bugs detected yet.
      </div>
    );
  }

  return (
    <ul className="space-y-xs">
      {bugs.map((bug, index) => (
        <li
          key={`${bug.title}-${index}`}
          className="rounded-md border border-bg-tertiary bg-bg-primary/80 px-sm py-xs text-xs"
        >
          <div className="mb-1 flex items-center justify-between gap-sm">
            <h3 className="text-xs font-semibold text-error">{bug.title}</h3>
            {bug.line != null && (
              <span className="font-mono text-[10px] text-[color:var(--foreground)]/70">
                Line {bug.line}
              </span>
            )}
          </div>
          <p className="mb-1 text-[11px] leading-snug text-[color:var(--foreground)]/85">
            {bug.description}
          </p>
          {bug.codeFix && (
            <div className="mt-xs rounded-sm bg-bg-secondary/80 p-xs font-mono text-[10px] text-[color:var(--foreground)]/90 whitespace-pre-wrap">
              {bug.codeFix}
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}

export default BugsList;


