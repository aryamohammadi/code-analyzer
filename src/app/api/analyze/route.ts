import { NextResponse } from "next/server";
import { analyzeCode, CodeAnalysisError } from "@/lib/openai";

interface AnalyzeRequestBody {
  code?: string;
  language?: string;
}

// The OpenAI call can take a while on longer snippets, so give the serverless
// function more headroom than the default 10s.
export const maxDuration = 30;

// TODO: Consider adding proper rate limiting here (e.g. using Upstash, Redis,
// or a simple token bucket in a shared store) to prevent abuse of the OpenAI API.

/**
 * POST handler for the /api/analyze endpoint.
 * Analyzes code using OpenAI and returns structured analysis results.
 *
 * @param request - The incoming HTTP request containing code and language in the body
 * @returns JSON response with analysis results or error message
 */
export async function POST(request: Request) {
  let body: AnalyzeRequestBody;

  try {
    body = (await request.json()) as AnalyzeRequestBody;
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON body." },
      { status: 400 },
    );
  }

  const code = body.code ?? "";
  const language = body.language ?? "javascript";

  if (!code.trim()) {
    return NextResponse.json(
      { error: "Code is required." },
      { status: 400 },
    );
  }

  try {
    const result = await analyzeCode(code, language);
    return NextResponse.json(result, { status: 200 });
  } catch (error) {
    if (error instanceof CodeAnalysisError) {
      return NextResponse.json(
        { error: error.message },
        { status: 500 },
      );
    }

    // In production, log to error tracking service
    return NextResponse.json(
      { error: "Unexpected error while analyzing code." },
      { status: 500 },
    );
  }
}


