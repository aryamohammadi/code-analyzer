import * as React from "react";

export interface ErrorToastProps {
  message: string;
}

/**
 * Error toast component for displaying analysis failures.
 * Features:
 * - Fixed position at bottom center
 * - Red-themed background
 * - Slide-up entrance animation
 * - Auto-dismisses after 4 seconds
 *
 * @param props - Component props
 * @param props.message - Error message to display
 */
export function ErrorToast({ message }: ErrorToastProps) {
  const [visible, setVisible] = React.useState(true);

  React.useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
    }, 4000);

    return () => clearTimeout(timer);
  }, []);

  if (!visible) {
    return null;
  }

  return (
    <div className="fixed bottom-4 left-1/2 z-50 w-full max-w-xs -translate-x-1/2 transform px-sm">
      <div className="animate-[slideUp_0.18s_ease-out] rounded-md border border-error/70 bg-error/90 px-md py-sm text-xs text-white shadow-lg">
        <strong className="block text-[11px] font-semibold">Analysis failed</strong>
        <span className="block text-[11px] leading-snug">{message}</span>
      </div>

      <style jsx>{`
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translate(-50%, 8px);
          }
          to {
            opacity: 1;
            transform: translate(-50%, 0);
          }
        }
      `}</style>
    </div>
  );
}

export default ErrorToast;


