import { create } from "zustand";
import type { AnalysisResult, Bug, Complexity, Improvement } from "@/types/analysis";

interface AnalysisState {
  code: string;
  language: string;
  analysis: AnalysisResult | null;
  loading: boolean;
  error: string | null;
  setCode: (code: string) => void;
  setLanguage: (language: string) => void;
  analyzeCode: () => Promise<void>;
  clearAnalysis: () => void;
}

/**
 * Maps the backend CodeAnalysisResult shape into the simpler AnalysisResult shape used on the client.
 *
 * @param raw - Raw response data from the API endpoint
 * @returns Normalized AnalysisResult with safe defaults
 */
function mapServerResultToAnalysisResult(raw: unknown): AnalysisResult {
  const rawObj = raw as Partial<{
    bugs?: unknown[];
    improvements?: unknown[];
    complexity?: Partial<Complexity>;
    summary?: string;
  }>;
  const bugs: Bug[] = Array.isArray(rawObj?.bugs)
    ? rawObj.bugs.map((bug: unknown): Bug => {
        const bugObj = bug as Partial<{
          line?: number | string;
          title?: string;
          description?: string;
          codeFix?: string;
          fix?: string;
        }>;
        return {
          line:
            typeof bugObj?.line === "number" && Number.isFinite(bugObj.line)
              ? String(bugObj.line)
              : typeof bugObj?.line === "string"
                ? bugObj.line
                : "",
          title: typeof bugObj?.title === "string" ? bugObj.title : "Unnamed bug",
          description:
            typeof bugObj?.description === "string" ? bugObj.description : "",
          fix:
            typeof bugObj?.codeFix === "string"
              ? bugObj.codeFix
              : typeof bugObj?.fix === "string"
                ? bugObj.fix
                : "",
        };
      })
    : [];

  const improvements: Improvement[] = Array.isArray(rawObj?.improvements)
    ? rawObj.improvements.map((item: unknown): Improvement => {
        const itemObj = item as Partial<{
          line?: number | string;
          title?: string;
          description?: string;
          suggestion?: string;
        }>;
        return {
          line:
            typeof itemObj?.line === "number" && Number.isFinite(itemObj.line)
              ? String(itemObj.line)
              : typeof itemObj?.line === "string"
                ? itemObj.line
                : "",
          title: typeof itemObj?.title === "string" ? itemObj.title : "Improvement",
          description:
            typeof itemObj?.description === "string" ? itemObj.description : "",
          suggestion:
            typeof itemObj?.suggestion === "string" ? itemObj.suggestion : "",
        };
      })
    : [];

  const complexityRaw = rawObj?.complexity ?? {};
  const complexity: Complexity = {
    score:
      typeof complexityRaw.score === "number" && Number.isFinite(complexityRaw.score)
        ? complexityRaw.score
        : 0,
    timeComplexity:
      typeof complexityRaw.timeComplexity === "string"
        ? complexityRaw.timeComplexity
        : "",
    spaceComplexity:
      typeof complexityRaw.spaceComplexity === "string"
        ? complexityRaw.spaceComplexity
        : "",
    explanation:
      typeof complexityRaw.explanation === "string"
        ? complexityRaw.explanation
        : "",
  };

  const summary =
    typeof rawObj?.summary === "string" ? rawObj.summary : "";

  return {
    bugs,
    improvements,
    complexity,
    summary,
  };
}

export const useAnalysisStore = create<AnalysisState>((set, get) => ({
  code: "",
  language: "javascript",
  analysis: null,
  loading: false,
  error: null,

  setCode: (code: string) => set({ code }),

  setLanguage: (language: string) => set({ language }),

  clearAnalysis: () => set({ analysis: null, error: null }),

  analyzeCode: async () => {
    const { code, language } = get();

    if (!code.trim()) {
      set({ error: "Please enter some code to analyze." });
      return;
    }

    set({ loading: true, error: null });

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ code, language }),
      });

      const data = await response.json();

      if (!response.ok) {
        const message =
          typeof data?.error === "string"
            ? data.error
            : "Failed to analyze code.";
        set({ error: message, loading: false });
        return;
      }

      const mapped = mapServerResultToAnalysisResult(data);
      set({ analysis: mapped, loading: false, error: null });
    } catch {
      // In production, log to error tracking service
      set({
        error: "Unexpected error while contacting the analysis API.",
        loading: false,
      });
    }
  },
}));


