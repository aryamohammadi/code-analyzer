import * as React from "react";

export interface ImprovementItem {
  line: number | null;
  title: string;
  description: string;
  suggestion?: string;
}

export interface ImprovementsListProps {
  improvements: ImprovementItem[];
}

/**
 * Renders a list of suggested improvements for the code.
 * Displays line numbers, issue descriptions, and improvement suggestions.
 *
 * @param props - Component props
 * @param props.improvements - Array of improvement items to display
 */
export function ImprovementsList({ improvements }: ImprovementsListProps) {
  if (!improvements || improvements.length === 0) {
    return (
      <div className="rounded-md border border-dashed border-bg-tertiary bg-bg-primary/60 px-sm py-xs text-xs text-[color:var(--foreground)]/70">
        No improvements suggested yet.
      </div>
    );
  }

  return (
    <ul className="space-y-xs">
      {improvements.map((item, index) => (
        <li
          key={`${item.title}-${index}`}
          className="rounded-md border border-bg-tertiary bg-bg-primary/80 px-sm py-xs text-xs"
        >
          <div className="mb-1 flex items-center justify-between gap-sm">
            <h3 className="text-xs font-semibold text-accent-primary">
              {item.title}
            </h3>
            {item.line != null && (
              <span className="font-mono text-[10px] text-[color:var(--foreground)]/70">
                Line {item.line}
              </span>
            )}
          </div>
          <p className="mb-1 text-[11px] leading-snug text-[color:var(--foreground)]/85">
            {item.description}
          </p>
          {item.suggestion && (
            <p className="mt-xs text-[11px] leading-snug text-[color:var(--foreground)]/90">
              <span className="font-semibold">Suggestion:</span>{" "}
              {item.suggestion}
            </p>
          )}
        </li>
      ))}
    </ul>
  );
}

export default ImprovementsList;


