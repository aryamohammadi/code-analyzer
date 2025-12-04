"use client";

import { useMemo } from "react";
import { CodeEditor, type CodeEditorProps } from "@/components/editor/CodeEditor";
import { ResultsPanel } from "@/components/results/ResultsPanel";
import { AnalyzeButton } from "@/components/ui/AnalyzeButton";
import { ErrorToast } from "@/components/ui/ErrorToast";
import { useAnalysisStore } from "@/store/analysisStore";

export default function Home() {
  const {
    code,
    language,
    analysis,
    loading,
    error,
    setCode,
    setLanguage,
    analyzeCode,
    clearAnalysis,
  } = useAnalysisStore();

  const hasError = Boolean(error);

  const analysisSections = useMemo(
    () => ({
      bugs:
        analysis && analysis.bugs.length > 0
          ? analysis.bugs
              .map((bug) =>
                [
                  bug.line ? `Line ${bug.line}` : null,
                  bug.title,
                  bug.description,
                  bug.fix ? `Fix: ${bug.fix}` : null,
                ]
                  .filter(Boolean)
                  .join(" – "),
              )
              .join("\n\n")
          : undefined,
      improvements:
        analysis && analysis.improvements.length > 0
          ? analysis.improvements
              .map((imp) =>
                [
                  imp.line ? `Line ${imp.line}` : null,
                  imp.title,
                  imp.description,
                  imp.suggestion ? `Suggestion: ${imp.suggestion}` : null,
                ]
                  .filter(Boolean)
                  .join(" – "),
              )
              .join("\n\n")
          : undefined,
      complexity:
        analysis && analysis.complexity
          ? [
              `Score: ${analysis.complexity.score}`,
              analysis.complexity.timeComplexity &&
                `Time: ${analysis.complexity.timeComplexity}`,
              analysis.complexity.spaceComplexity &&
                `Space: ${analysis.complexity.spaceComplexity}`,
              analysis.complexity.explanation,
            ]
              .filter(Boolean)
              .join("\n")
          : undefined,
      summary: analysis?.summary || undefined,
    }),
    [analysis],
  );

  const handleAnalyzeClick = async () => {
    await analyzeCode();
  };

  const showClearButton = Boolean(analysis);

  return (
    <div className="relative flex min-h-[calc(100vh-3.5rem)] flex-col gap-sm">
      <div className="flex flex-col gap-xs pb-xs">
        <h1 className="text-lg font-semibold text-[color:var(--foreground)]">
          CodeLens
        </h1>
        <p className="text-xs text-[color:var(--foreground)]/75">
          Paste a snippet, choose a language, and let the analyzer highlight
          bugs, improvements, and complexity.
        </p>
      </div>

      <div className="grid gap-sm md:grid-cols-2">
        <div className="flex flex-col gap-xs">
          <CodeEditor
            value={code}
            onChange={setCode}
            language={language as CodeEditorProps["language"]}
            onLanguageChange={setLanguage as CodeEditorProps["onLanguageChange"]}
          />

          <div className="mt-xs flex items-center justify-between gap-sm">
            <div className="flex items-center gap-2 text-[10px] text-[color:var(--foreground)]/70">
              {loading ? "Analyzing your code…" : "Ready to analyze your code."}
            </div>
            <div className="flex items-center gap-2">
              {showClearButton && (
                <button
                  type="button"
                  onClick={clearAnalysis}
                  disabled={loading}
                  className="rounded-md border border-bg-tertiary bg-bg-secondary px-sm py-xs text-[11px] text-[color:var(--foreground)]/80 transition hover:border-accent-primary disabled:opacity-60"
                >
                  Clear
                </button>
              )}
              <AnalyzeButton
                onClick={handleAnalyzeClick}
                loading={loading}
                disabled={!code.trim()}
              />
            </div>
          </div>
        </div>

        <div className="mt-sm md:mt-0">
          <ResultsPanel analysis={analysisSections} loading={loading} />
        </div>
      </div>

      {hasError && error && <ErrorToast message={error} />}
    </div>
  );
}

