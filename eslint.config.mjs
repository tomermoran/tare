import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import tare from "./eslint-rules/tare.mjs";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Project rules from CLAUDE.md (eslint-rules/tare.mjs).
  {
    files: ["src/**/*.{ts,tsx}"],
    plugins: { tare },
    rules: { "tare/logical-css": "error" },
  },
  {
    files: ["src/components/**/*.{ts,tsx}", "src/app/**/*.{ts,tsx}"],
    ignores: ["**/*.stories.{ts,tsx}", "**/*.test.{ts,tsx}"],
    rules: {
      "tare/no-hex-colors": "error",
      "tare/no-raw-grey": "error",
      "tare/no-jsx-strings": "error",
      "tare/reach-server": "error",
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Storybook build output.
    "storybook-static/**",
  ]),
]);

export default eslintConfig;
