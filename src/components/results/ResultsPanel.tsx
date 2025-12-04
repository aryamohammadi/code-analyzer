import * as React from "react";
import { AlertCircle, CheckCircle2, Gauge, ListChecks } from "lucide-react";

export interface AnalysisSections {
  bugs?: string;
  improvements?: string;
  complexity?: string;
  summary?: string;
}

export interface ResultsPanelProps {
  analysis: AnalysisSections | null;
  loading: boolean;
}

interface SectionConfig {
  key: keyof AnalysisSections;
  title: string;
  icon: React.ReactNode;
  colorClass: string;
}

const sections: SectionConfig[] = [
  {
    key: "bugs",
    title: "Bugs",
    icon: <AlertCircle className="h-4 w-4" aria-hidden="true" />,
    colorClass: "text-error",
  },
  {
    key: "improvements",
    title: "Improvements",
    icon: <ListChecks className="h-4 w-4" aria-hidden="true" />,
    colorClass: "text-accent-primary",
  },
  {
    key: "complexity",
    title: "Complexity",
    icon: <Gauge className="h-4 w-4" aria-hidden="true" />,
    colorClass: "text-warning",
  },
  {
    key: "summary",
    title: "Summary",
    icon: <CheckCircle2 className="h-4 w-4" aria-hidden="true" />,
    colorClass: "text-accent-primary",
  },
];

function SkeletonSection({ title }: { title: string }) {
  return (
    <article className="py-sm animate-pulse">
      <div className="flex w-full items-center justify-between gap-sm">
        <div className="flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-bg-tertiary/60" />
          <div className="h-3 w-20 rounded-sm bg-bg-tertiary/60" aria-hidden="true" />
        </div>
        <span className="h-2 w-8 rounded-sm bg-bg-tertiary/60" aria-hidden="true" />
      </div>
      <div className="mt-xs space-y-1.5">
        <div className="h-2 w-full rounded-sm bg-bg-tertiary/60" aria-hidden="true" />
        <div className="h-2 w-5/6 rounded-sm bg-bg-tertiary/60" aria-hidden="true" />
        {title === "Complexity" && (
          <div className="mt-1 h-2 w-2/3 rounded-pill bg-bg-tertiary/60" aria-hidden="true" />
        )}
      </div>
    </article>
  );
}

/**
 * Panel for displaying structured analysis results.
 * Features:
 * - Empty state when no analysis is present
 * - Collapsible sections for Bugs, Improvements, Complexity, and Summary
 * - Loading skeleton states
 *
 * @param props - Component props
 * @param props.analysis - Analysis sections data to display
 * @param props.loading - Whether analysis is in progress
 */
export function ResultsPanel({ analysis, loading }: ResultsPanelProps) {
  const [openSections, setOpenSections] = React.useState<Record<string, boolean>>(
    () => ({
      bugs: true,
      improvements: true,
      complexity: true,
      summary: true,
    }),
  );

  const toggleSection = (key: keyof AnalysisSections) => {
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const hasAnyContent = Boolean(
    analysis &&
      (analysis.bugs ||
        analysis.improvements ||
        analysis.complexity ||
        analysis.summary),
  );

  return (
    <section className="flex min-h-[12rem] flex-col rounded-md border border-bg-tertiary bg-bg-secondary/80 p-sm">
      <header className="mb-sm flex items-center justify-between gap-sm">
        <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-primary">
          Analysis Results
        </h2>
        {loading && (
          <span className="text-[10px] text-[color:var(--foreground)]/70">
            Analyzing…
          </span>
        )}
      </header>

      {loading ? (
        <div className="flex flex-col divide-y divide-bg-tertiary/70">
          {sections.map(({ title }) => (
            <SkeletonSection key={title} title={title} />
          ))}
        </div>
      ) : (
        <>
          {!hasAnyContent && (
            <div className="flex flex-1 flex-col items-center justify-center gap-xs rounded-md border border-dashed border-bg-tertiary bg-bg-primary/60 px-md py-lg text-center">
              <Gauge className="h-6 w-6 text-[color:var(--foreground)]/40" />
              <div className="space-y-1">
                <p className="text-sm font-medium text-[color:var(--foreground)]">
                  No analysis yet
                </p>
                <p className="text-xs text-[color:var(--foreground)]/70">
                  Paste some code and run an analysis to see bugs, improvements, and
                  complexity insights here.
                </p>
              </div>
            </div>
          )}

          {hasAnyContent && (
            <div className="flex flex-col divide-y divide-bg-tertiary/70">
              {sections.map(({ key, title, icon, colorClass }, index) => {
                const content = analysis?.[key];
                if (!content) return null;

                const isOpen = openSections[key];

                return (
                  <article
                    key={key}
                    className="py-sm animate-[fadeInUp_0.22s_ease-out_forwards]"
                    style={{ animationDelay: `${index * 60}ms` }}
                  >
                    <button
                      type="button"
                      onClick={() => toggleSection(key)}
                      className="flex w-full items-center justify-between gap-sm text-left transition-colors duration-150 hover:bg-bg-tertiary/30"
                    >
                      <div className="flex items-center gap-2">
                        <span
                          className={`flex h-6 w-6 items-center justify-center rounded-full bg-bg-tertiary/80 ${colorClass}`}
                        >
                          {icon}
                        </span>
                        <span className="text-xs font-semibold uppercase tracking-wide">
                          {title}
                        </span>
                      </div>
                      <span className="text-[10px] text-[color:var(--foreground)]/60">
                        {isOpen ? "Hide" : "Show"}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="mt-xs whitespace-pre-wrap text-xs leading-relaxed text-[color:var(--foreground)]/85 transition-colors duration-150">
                        {content}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </>
      )}
    </section>
  );
}

export default ResultsPanel;


