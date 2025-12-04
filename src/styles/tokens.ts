// Central design tokens for the CodeLens UI.
// These are used both by Tailwind (via `tailwind.config.ts`) and
// can be imported directly in components or styling utilities.

// Raw color values used across the app.
export const colors = {
  bgPrimary: "#0a0a0b",
  bgSecondary: "#111113",
  bgTertiary: "#1a1a1d",
  accentPrimary: "#22c55e",
  error: "#ef4444",
  warning: "#f59e0b",
} as const;

// CSS variable names + values for colors so we can keep a single source of truth.
export const colorVars = {
  "--color-bg-primary": colors.bgPrimary,
  "--color-bg-secondary": colors.bgSecondary,
  "--color-bg-tertiary": colors.bgTertiary,
  "--color-accent-primary": colors.accentPrimary,
  "--color-error": colors.error,
  "--color-warning": colors.warning,
} as const;

// Typography families.
export const fonts = {
  // Used for UI text and headings.
  sans: '"Outfit", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  // Used for code blocks and technical readouts.
  mono: '"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
} as const;

export const fontVars = {
  "--font-sans-ui": fonts.sans,
  "--font-mono-ui": fonts.mono,
} as const;

// Border radius scale.
export const radii = {
  sm: "0.25rem",
  md: "0.5rem",
  lg: "0.75rem",
  xl: "1rem",
  pill: "9999px",
} as const;

export const radiusVars = {
  "--radius-sm": radii.sm,
  "--radius-md": radii.md,
  "--radius-lg": radii.lg,
  "--radius-xl": radii.xl,
  "--radius-pill": radii.pill,
} as const;

// Spacing scale for layout and components.
export const spacing = {
  xs: "0.25rem",
  sm: "0.5rem",
  md: "0.75rem",
  lg: "1rem",
  xl: "1.5rem",
  "2xl": "2rem",
} as const;

export const spacingVars = {
  "--space-xs": spacing.xs,
  "--space-sm": spacing.sm,
  "--space-md": spacing.md,
  "--space-lg": spacing.lg,
  "--space-xl": spacing.xl,
  "--space-2xl": spacing["2xl"],
} as const;


