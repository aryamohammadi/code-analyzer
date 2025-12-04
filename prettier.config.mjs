/** @type {import("prettier").Config} */
const config = {
  // Use 2 spaces for indentation to match typical Next.js projects
  tabWidth: 2,
  // Always use semicolons for clearer diffs
  semi: true,
  // Use double quotes to align with the default Next.js template
  singleQuote: false,
  // Add trailing commas where valid in ES5 (objects, arrays, etc.)
  trailingComma: "es5",
  // Include parentheses around a sole arrow function parameter
  arrowParens: "always",
  // Ensure consistent line endings across OSes
  endOfLine: "lf",
};

export default config;


