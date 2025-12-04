import type { Config } from "tailwindcss";
import {
  colors,
  fonts,
  radii,
  spacing,
} from "./src/styles/tokens";

// Tailwind configuration wired to the design tokens in `src/styles/tokens.ts`.
// This keeps utility classes (bg-*, text-*, rounded-*, etc.) in sync with
// the system of CSS variables and values defined there.

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx,js,jsx}",
    "./src/components/**/*.{ts,tsx,js,jsx}",
    "./src/features/**/*.{ts,tsx,js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Background surfaces
        "bg-primary": colors.bgPrimary,
        "bg-secondary": colors.bgSecondary,
        "bg-tertiary": colors.bgTertiary,

        // Accent + status
        "accent-primary": colors.accentPrimary,
        error: colors.error,
        warning: colors.warning,
      },
      fontFamily: {
        // These hook into our Outfit + JetBrains Mono choices.
        sans: [fonts.sans],
        mono: [fonts.mono],
      },
      borderRadius: {
        sm: radii.sm,
        md: radii.md,
        lg: radii.lg,
        xl: radii.xl,
        pill: radii.pill,
      },
      spacing: {
        xs: spacing.xs,
        sm: spacing.sm,
        md: spacing.md,
        lg: spacing.lg,
        xl: spacing.xl,
        "2xl": spacing["2xl"],
      },
    },
  },
  plugins: [],
};

export default config;


