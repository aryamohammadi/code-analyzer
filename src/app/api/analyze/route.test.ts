/**
 * @jest-environment node
 */
import { POST } from "@/app/api/analyze/route";
import { analyzeCode, CodeAnalysisError } from "@/lib/openai";

// Mock the OpenAI module
jest.mock("@/lib/openai", () => ({
  analyzeCode: jest.fn(),
  CodeAnalysisError: class CodeAnalysisError extends Error {
    constructor(message: string) {
      super(message);
      this.name = "CodeAnalysisError";
    }
  },
}));

// Mock NextResponse
jest.mock("next/server", () => ({
  NextResponse: {
    json: jest.fn((data, init) => {
      const response = new Response(JSON.stringify(data), {
        status: init?.status || 200,
        headers: { "Content-Type": "application/json" },
      });
      return response;
    }),
  },
}));

const mockAnalyzeCode = analyzeCode as jest.MockedFunction<typeof analyzeCode>;

describe("/api/analyze", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("POST", () => {
    it("should return successful analysis response", async () => {
      const mockAnalysisResult = {
        bugs: [
          {
            line: 5,
            title: "Potential null reference",
            description: "Variable may be null",
            codeFix: "Add null check",
          },
        ],
        improvements: [
          {
            line: 10,
            title: "Use const instead of let",
            description: "Variable is never reassigned",
            suggestion: "Change let to const",
          },
        ],
        complexity: {
          score: 7,
          timeComplexity: "O(n)",
          spaceComplexity: "O(1)",
          explanation: "Linear time complexity",
        },
        summary: "Code is generally well-structured with minor improvements needed.",
      };

      mockAnalyzeCode.mockResolvedValue(mockAnalysisResult);

      const request = new Request("http://localhost/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          code: "function test() { return true; }",
          language: "javascript",
        }),
      });

      const response = await POST(request);
      const responseData = await response.json();

      expect(mockAnalyzeCode).toHaveBeenCalledTimes(1);
      expect(mockAnalyzeCode).toHaveBeenCalledWith(
        "function test() { return true; }",
        "javascript",
      );
      expect(responseData).toEqual(mockAnalysisResult);
      expect(response.status).toBe(200);
    });

    it("should return 400 error for missing code", async () => {
      const request = new Request("http://localhost/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          language: "javascript",
        }),
      });

      const response = await POST(request);
      const responseData = await response.json();

      expect(mockAnalyzeCode).not.toHaveBeenCalled();
      expect(responseData).toEqual({ error: "Code is required." });
      expect(response.status).toBe(400);
    });

    it("should return 400 error for empty code string", async () => {
      const request = new Request("http://localhost/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          code: "   ",
          language: "javascript",
        }),
      });

      const response = await POST(request);
      const responseData = await response.json();

      expect(mockAnalyzeCode).not.toHaveBeenCalled();
      expect(responseData).toEqual({ error: "Code is required." });
      expect(response.status).toBe(400);
    });

    it("should return 400 error for invalid JSON body", async () => {
      const request = new Request("http://localhost/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: "invalid json",
      });

      const response = await POST(request);
      const responseData = await response.json();

      expect(mockAnalyzeCode).not.toHaveBeenCalled();
      expect(responseData).toEqual({ error: "Invalid JSON body." });
      expect(response.status).toBe(400);
    });

    it("should handle CodeAnalysisError and return 500", async () => {
      const errorMessage = "Invalid language specified.";
      mockAnalyzeCode.mockRejectedValue(new CodeAnalysisError(errorMessage));

      const request = new Request("http://localhost/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          code: "function test() { return true; }",
          language: "invalid-language",
        }),
      });

      const response = await POST(request);
      const responseData = await response.json();

      expect(mockAnalyzeCode).toHaveBeenCalledTimes(1);
      expect(mockAnalyzeCode).toHaveBeenCalledWith(
        "function test() { return true; }",
        "invalid-language",
      );
      expect(responseData).toEqual({ error: errorMessage });
      expect(response.status).toBe(500);
    });

    it("should handle unexpected errors and return 500", async () => {
      const unexpectedError = new Error("Unexpected error");
      mockAnalyzeCode.mockRejectedValue(unexpectedError);
      const consoleSpy = jest.spyOn(console, "error").mockImplementation();

      const request = new Request("http://localhost/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          code: "function test() { return true; }",
          language: "javascript",
        }),
      });

      const response = await POST(request);
      const responseData = await response.json();

      expect(mockAnalyzeCode).toHaveBeenCalledTimes(1);
      expect(responseData).toEqual({
        error: "Unexpected error while analyzing code.",
      });
      expect(response.status).toBe(500);
      expect(consoleSpy).toHaveBeenCalled();
      consoleSpy.mockRestore();
    });

    it("should default language to javascript when not provided", async () => {
      const mockAnalysisResult = {
        bugs: [],
        improvements: [],
        complexity: { score: null },
        summary: "No issues found.",
      };

      mockAnalyzeCode.mockResolvedValue(mockAnalysisResult);

      const request = new Request("http://localhost/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          code: "function test() { return true; }",
        }),
      });

      const response = await POST(request);
      await response.json();

      expect(mockAnalyzeCode).toHaveBeenCalledWith(
        "function test() { return true; }",
        "javascript",
      );
    });
  });
});

