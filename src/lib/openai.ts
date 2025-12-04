import OpenAI from "openai";

// Types that describe the structured analysis we expect back from OpenAI.
// These mirror the UI result components so the contract stays consistent.

export interface AnalyzedBug {
  line: number | null;
  title: string;
  description: string;
  codeFix?: string;
}

export interface AnalyzedImprovement {
  line: number | null;
  title: string;
  description: string;
  suggestion?: string;
}

export interface ComplexityAnalysis {
  score: number | null; // 1–10, where higher is more complex
  timeComplexity?: string; // e.g. "O(n log n)"
  spaceComplexity?: string; // e.g. "O(n)"
  explanation?: string;
}

export interface CodeAnalysisResult {
  bugs: AnalyzedBug[];
  improvements: AnalyzedImprovement[];
  complexity: ComplexityAnalysis;
  summary: string;
}

export class CodeAnalysisError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "CodeAnalysisError";
  }
}

// Lazy initialization of OpenAI client to avoid errors at module load time
let openai: OpenAI | null = null;

/**
 * Gets or creates the OpenAI client instance.
 * Throws CodeAnalysisError if OPENAI_API_KEY is not set.
 * @returns Initialized OpenAI client
 * @throws {CodeAnalysisError} If OPENAI_API_KEY environment variable is missing
 */
function getOpenAIClient(): OpenAI {
  if (!openai) {
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      throw new CodeAnalysisError(
        "OPENAI_API_KEY is not set. Add it to your .env.local file.",
      );
    }
    openai = new OpenAI({
      apiKey: apiKey,
    });
  }
  return openai;
}

const BASE_RESULT: CodeAnalysisResult = {
  bugs: [],
  improvements: [],
  complexity: {
    score: null,
  },
  summary: "",
};

/**
 * Analyzes code using OpenAI's GPT model and returns structured analysis results.
 * This function is intended for server-side use only.
 *
 * @param code - The source code to analyze
 * @param language - The programming language of the code (e.g., "javascript", "python")
 * @returns Promise resolving to a structured analysis result with bugs, improvements, complexity, and summary
 * @throws {CodeAnalysisError} If the API key is missing, OpenAI returns an error, or parsing fails
 */
export async function analyzeCode(
  code: string,
  language: string,
): Promise<CodeAnalysisResult> {
  if (!code.trim()) {
    return BASE_RESULT;
  }

  try {
    const client = getOpenAIClient();
    const completion = await client.chat.completions.create({
      model: "gpt-4o-mini",
      temperature: 0.2,
      messages: [
        {
          role: "system",
          content:
            "You are a precise code analysis engine. Given a code snippet and its language, " +
            "you must return a STRICT JSON object with this exact TypeScript shape:\n\n" +
            "interface AnalyzedBug {\n" +
            "  line: number | null; // 1-based line number if known\n" +
            "  title: string;       // short bug title\n" +
            "  description: string; // explanation of the bug\n" +
            "  codeFix?: string;    // optional code snippet or description of the fix\n" +
            "}\n\n" +
            "interface AnalyzedImprovement {\n" +
            "  line: number | null;  // line number for where the improvement applies\n" +
            "  title: string;        // short summary of the improvement\n" +
            "  description: string;  // explanation of the issue\n" +
            "  suggestion?: string;  // concrete suggestion for how to improve it\n" +
            "}\n\n" +
            "interface ComplexityAnalysis {\n" +
            "  score: number | null;   // from 1 (simple) to 10 (very complex)\n" +
            "  timeComplexity?: string;  // e.g. 'O(n log n)'\n" +
            "  spaceComplexity?: string; // e.g. 'O(n)'\n" +
            "  explanation?: string;     // brief explanation of the score\n" +
            "}\n\n" +
            "interface CodeAnalysisResult {\n" +
            "  bugs: AnalyzedBug[];\n" +
            "  improvements: AnalyzedImprovement[];\n" +
            "  complexity: ComplexityAnalysis;\n" +
            "  summary: string; // overall natural-language assessment\n" +
            "}\n\n" +
            "Return ONLY a JSON object matching CodeAnalysisResult. Do not include any " +
            "extra keys, comments, prose, or markdown. If something is unknown, use null " +
            "or an empty array as appropriate.",
        },
        {
          role: "user",
          content: [
            {
              type: "text",
              text:
                `Analyze the following ${language} code and respond with JSON matching CodeAnalysisResult.\n\n` +
                "CODE START\n" +
                code +
                "\nCODE END\n",
            },
          ],
        },
      ],
      response_format: { type: "json_object" },
    });

    const content = completion.choices[0]?.message?.content;

    if (!content) {
      throw new CodeAnalysisError("OpenAI returned an empty response.");
    }

    let parsed: unknown;
    try {
      parsed = JSON.parse(content);
    } catch {
      // Surface a clean error. In production, log to telemetry service.
      throw new CodeAnalysisError("Failed to parse analysis JSON from OpenAI.");
    }

    const result = normalizeAnalysisResult(parsed);
    return result;
  } catch (error) {
    if (error instanceof CodeAnalysisError) {
      throw error;
    }

    // In production, log to telemetry service instead of console
    throw new CodeAnalysisError("Unexpected error while analyzing code.");
  }
}

/**
 * Normalizes and validates the analysis result from OpenAI.
 * Ensures type safety even if the model returns slightly off-spec JSON.
 *
 * @param input - Raw parsed JSON from OpenAI response
 * @returns Normalized CodeAnalysisResult with safe defaults for missing fields
 */
function normalizeAnalysisResult(input: unknown): CodeAnalysisResult {
  const safe: CodeAnalysisResult = { ...BASE_RESULT, complexity: { ...BASE_RESULT.complexity } };

  if (!input || typeof input !== "object") {
    return safe;
  }

  const obj = input as Partial<CodeAnalysisResult>;

  if (Array.isArray(obj.bugs)) {
    safe.bugs = obj.bugs
      .filter(Boolean)
      .map((bug: unknown): AnalyzedBug => {
        const bugObj = bug as Partial<AnalyzedBug>;
        return {
          line:
            typeof bugObj?.line === "number" && Number.isFinite(bugObj.line)
              ? bugObj.line
              : null,
          title: typeof bugObj?.title === "string" ? bugObj.title : "Unnamed bug",
          description:
            typeof bugObj?.description === "string" ? bugObj.description : "",
          codeFix:
            typeof bugObj?.codeFix === "string" && bugObj.codeFix.length > 0
              ? bugObj.codeFix
              : undefined,
        };
      });
  }

  if (Array.isArray(obj.improvements)) {
    safe.improvements = obj.improvements
      .filter(Boolean)
      .map((item: unknown): AnalyzedImprovement => {
        const itemObj = item as Partial<AnalyzedImprovement>;
        return {
          line:
            typeof itemObj?.line === "number" && Number.isFinite(itemObj.line)
              ? itemObj.line
              : null,
          title: typeof itemObj?.title === "string" ? itemObj.title : "Improvement",
          description:
            typeof itemObj?.description === "string" ? itemObj.description : "",
          suggestion:
            typeof itemObj?.suggestion === "string" && itemObj.suggestion.length > 0
              ? itemObj.suggestion
              : undefined,
        };
      });
  }

  if (obj.complexity && typeof obj.complexity === "object") {
    const c = obj.complexity as Partial<ComplexityAnalysis>;
    safe.complexity = {
      score:
        typeof c.score === "number" && Number.isFinite(c.score)
          ? c.score
          : null,
      timeComplexity:
        typeof c.timeComplexity === "string" ? c.timeComplexity : undefined,
      spaceComplexity:
        typeof c.spaceComplexity === "string" ? c.spaceComplexity : undefined,
      explanation:
        typeof c.explanation === "string" ? c.explanation : undefined,
    };
  }

  if (typeof obj.summary === "string") {
    safe.summary = obj.summary;
  }

  return safe;
}


