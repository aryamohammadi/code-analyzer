import * as React from "react";

export interface AnalyzeButtonProps {
  onClick: () => void | Promise<void>;
  loading?: boolean;
  disabled?: boolean;
}

/**
 * Primary call-to-action button for running code analysis.
 * Features:
 * - Green gradient background
 * - Loading spinner and label
 * - Disabled state when requested (e.g. no code or loading)
 * - Hover lift animation for better UX
 *
 * @param props - Component props
 * @param props.onClick - Handler function called when button is clicked
 * @param props.loading - Whether analysis is in progress
 * @param props.disabled - Whether button should be disabled
 */
export function AnalyzeButton({
  onClick,
  loading = false,
  disabled = false,
}: AnalyzeButtonProps) {
  const isDisabled = disabled || loading;

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={isDisabled}
      className="inline-flex items-center gap-2 rounded-md bg-gradient-to-r from-[#22c55e] to-[#16a34a] px-md py-xs text-[11px] font-semibold text-black shadow-sm transition-transform transition-shadow transition-colors duration-150 hover:-translate-y-[1px] hover:shadow-md hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70"
      aria-busy={loading}
    >
      {loading && (
        <span className="inline-flex h-3 w-3 items-center justify-center">
          <span className="h-3 w-3 animate-spin rounded-full border border-black/10 border-t-black" />
        </span>
      )}
      <span>{loading ? "Analyzing…" : "Analyze Code"}</span>
    </button>
  );
}

export default AnalyzeButton;


