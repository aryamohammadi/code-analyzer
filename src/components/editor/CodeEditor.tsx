import * as React from "react";

// Type definitions for react-syntax-highlighter components
type SyntaxHighlighterComponent = React.ComponentType<{
  language: string;
  style: Record<string, React.CSSProperties>;
  customStyle?: React.CSSProperties;
  showLineNumbers?: boolean;
  children: string;
}>;

let SyntaxHighlighter: SyntaxHighlighterComponent | null = null;
let vscDarkPlus: Record<string, React.CSSProperties> | null = null;

// Lazily require react-syntax-highlighter so that Jest (which runs in a more
// limited Node environment) doesn't need to parse ESM-only deps from that
// package at import time.
if (typeof window !== "undefined" && typeof jest === "undefined") {
   
  // @ts-expect-error - Dynamic require for lazy loading in browser
  const syntax = require("react-syntax-highlighter");
   
  // @ts-expect-error - Dynamic require for lazy loading in browser
  const style = require("react-syntax-highlighter/dist/cjs/styles/prism");
  SyntaxHighlighter = syntax.Prism;
  vscDarkPlus = style.vscDarkPlus;
}

type CodeLanguage =
  | "javascript"
  | "typescript"
  | "python"
  | "java"
  | "cpp"
  | "c"
  | "go"
  | "rust";

export interface CodeEditorProps {
  value: string;
  onChange: (value: string) => void;
  language: CodeLanguage;
  onLanguageChange: (language: CodeLanguage) => void;
}

/**
 * Code editor component with syntax highlighting preview.
 * Features:
 * - Monospace textarea for code input
 * - Language selector for common programming languages
 * - Line and character count display
 * - Optional syntax-highlighted preview
 *
 * @param props - Component props
 * @param props.value - Current code content
 * @param props.onChange - Callback when code changes
 * @param props.language - Selected programming language
 * @param props.onLanguageChange - Callback when language changes
 */
export function CodeEditor({
  value,
  onChange,
  language,
  onLanguageChange,
}: CodeEditorProps) {
  const [showPreview, setShowPreview] = React.useState(true);

  const handleTextChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    onChange(event.target.value);
  };

  const handleLanguageChange = (
    event: React.ChangeEvent<HTMLSelectElement>,
  ) => {
    onLanguageChange(event.target.value as CodeLanguage);
  };

  const lineCount = value.length > 0 ? value.split(/\r?\n/).length : 1;
  const charCount = value.length;

  // Map our language union to react-syntax-highlighter language keys.
  const syntaxLanguage = React.useMemo(() => {
    switch (language) {
      case "typescript":
        return "typescript";
      case "javascript":
        return "javascript";
      case "python":
        return "python";
      case "java":
        return "java";
      case "cpp":
        return "cpp";
      case "c":
        return "c";
      case "go":
        return "go";
      case "rust":
        return "rust";
      default:
        return "javascript";
    }
  }, [language]);

  return (
    <section className="flex flex-col gap-xs rounded-md border border-bg-tertiary bg-bg-primary/80 p-sm">
      <div className="flex items-center justify-between gap-sm">
        <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-primary">
          Code Editor
        </h2>

        <div className="flex items-center gap-2">
          <label className="flex items-center gap-2 text-xs text-[color:var(--foreground)]/80">
            <span className="hidden sm:inline">Language</span>
            <select
              value={language}
              onChange={handleLanguageChange}
              className="rounded-sm border border-bg-tertiary bg-bg-secondary px-sm py-xs text-xs font-medium text-[color:var(--foreground)] outline-none focus:border-accent-primary"
            >
              <option value="javascript">JavaScript</option>
              <option value="typescript">TypeScript</option>
              <option value="python">Python</option>
              <option value="java">Java</option>
              <option value="cpp">C++</option>
              <option value="c">C</option>
              <option value="go">Go</option>
              <option value="rust">Rust</option>
            </select>
          </label>

          <button
            type="button"
            onClick={() => setShowPreview((prev) => !prev)}
            className="hidden rounded-md border border-bg-tertiary bg-bg-secondary px-sm py-xs text-[10px] text-[color:var(--foreground)]/80 transition-colors duration-150 hover:border-accent-primary hover:text-accent-primary sm:inline-flex"
          >
            {showPreview ? "Hide preview" : "Show preview"}
          </button>
        </div>
      </div>

      <div className="relative">
        <textarea
          value={value}
          onChange={handleTextChange}
          spellCheck={false}
          className="font-mono block h-64 w-full resize-y rounded-md border border-bg-tertiary bg-bg-secondary px-sm py-xs text-sm text-[color:var(--foreground)] outline-none transition-colors transition-shadow duration-150 focus:border-accent-primary focus:shadow-[0_0_0_1px_rgba(34,197,94,0.35)] focus:ring-0"
          placeholder="// Paste or type your code here"
        />
      </div>

      <div className="flex items-center justify-between text-[10px] text-[color:var(--foreground)]/70">
        <span>
          Lines: <span className="font-mono">{lineCount}</span>
        </span>
        <span>
          Characters: <span className="font-mono">{charCount}</span>
        </span>
      </div>

      {showPreview && value.trim().length > 0 && SyntaxHighlighter && vscDarkPlus && (
        <div className="mt-xs rounded-md border border-bg-tertiary bg-bg-secondary/80 p-xs text-xs">
          <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[color:var(--foreground)]/60">
            Preview
          </p>
          <div className="overflow-auto rounded-sm border border-bg-tertiary/60">
            <SyntaxHighlighter
              language={syntaxLanguage}
              style={vscDarkPlus}
              customStyle={{
                margin: 0,
                padding: "0.75rem",
                background: "transparent",
                fontSize: "0.75rem",
              }}
              showLineNumbers
            >
              {value}
            </SyntaxHighlighter>
          </div>
        </div>
      )}
    </section>
  );
}

export default CodeEditor;


