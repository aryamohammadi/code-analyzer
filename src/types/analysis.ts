// Shared TypeScript interfaces for structured code analysis results.
// These can be used on both client and server to keep the contract in sync.

export interface Bug {
  line: string;
  title: string;
  description: string;
  fix: string;
}

export interface Improvement {
  line: string;
  title: string;
  description: string;
  suggestion: string;
}

export interface Complexity {
  score: number;
  timeComplexity: string;
  spaceComplexity: string;
  explanation: string;
}

export interface AnalysisResult {
  bugs: Bug[];
  improvements: Improvement[];
  complexity: Complexity;
  summary: string;
}


