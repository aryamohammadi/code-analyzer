import * as React from "react";

export interface ComplexityCardProps {
  // Normalized score from 1 (simple) to 10 (very complex)
  score: number | null;
  timeComplexity?: string;
  spaceComplexity?: string;
  explanation?: string;
}

/**
 * Maps a numeric complexity score into a label and color class.
 *
 * @param score - Complexity score from 1-10, or null
 * @returns Object with label and color class for the score
 */
function getScoreMeta(score: number | null) {
  if (score == null || Number.isNaN(score)) {
    return { label: "N/A", colorClass: "text-[color:var(--foreground)]/60" };
  }

  if (score <= 3) {
    return { label: "Low", colorClass: "text-accent-primary" };
  }
  if (score <= 7) {
    return { label: "Moderate", colorClass: "text-warning" };
  }
  return { label: "High", colorClass: "text-error" };
}

/**
 * Displays code complexity analysis with score, time/space complexity, and explanation.
 *
 * @param props - Component props
 * @param props.score - Complexity score from 1-10, or null
 * @param props.timeComplexity - Big O time complexity notation (e.g., "O(n)")
 * @param props.spaceComplexity - Big O space complexity notation (e.g., "O(1)")
 * @param props.explanation - Textual explanation of the complexity
 */
export function ComplexityCard({
  score,
  timeComplexity,
  spaceComplexity,
  explanation,
}: ComplexityCardProps) {
  if (
    score == null &&
    !timeComplexity &&
    !spaceComplexity &&
    !explanation
  ) {
    return (
      <div className="rounded-md border border-dashed border-bg-tertiary bg-bg-primary/60 px-sm py-xs text-xs text-[color:var(--foreground)]/70">
        No complexity analysis available yet.
      </div>
    );
  }

  const safeScore = score != null ? Math.min(Math.max(score, 1), 10) : null;
  const { label, colorClass } = getScoreMeta(safeScore);
  const progressPercent = safeScore ? (safeScore / 10) * 100 : 0;

  return (
    <article className="rounded-md border border-bg-tertiary bg-bg-primary/80 p-sm text-xs">
      <header className="mb-xs flex items-center justify-between gap-sm">
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wide text-[color:var(--foreground)]">
            Complexity
          </h3>
          <p className={`text-[10px] ${colorClass}`}>
            Score: {safeScore ?? "N/A"}{" "}
            {label !== "N/A" && <span>({label})</span>}
          </p>
        </div>
        <div className="text-right text-[10px] text-[color:var(--foreground)]/70">
          {timeComplexity && <p>Time: {timeComplexity}</p>}
          {spaceComplexity && <p>Space: {spaceComplexity}</p>}
        </div>
      </header>

      {/* Visual score bar */}
      <div className="mb-xs h-2 w-full overflow-hidden rounded-pill bg-bg-secondary/80">
        <div
          className={`h-full rounded-pill bg-accent-primary transition-[width] duration-300 ${
            safeScore && safeScore >= 8
              ? "bg-error"
              : safeScore && safeScore >= 4
                ? "bg-warning"
                : "bg-accent-primary"
          }`}
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {explanation && (
        <p className="text-[11px] leading-snug text-[color:var(--foreground)]/85 whitespace-pre-wrap">
          {explanation}
        </p>
      )}
    </article>
  );
}

export default ComplexityCard;


