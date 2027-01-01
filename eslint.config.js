import js from "@eslint/js";
import globals from "globals";
import { defineConfig, globalIgnores } from "eslint/config";

export default defineConfig([
  globalIgnores([
    "dist",
    ".ssr",
    ".claude",
    "archive",
    "components.js",
    "graphify-out",
    ".wrangler",
    "v1",
  ]),
  {
    files: ["**/*.{js,jsx,cjs}"],
    extends: [js.configs.recommended],
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
        gsap: "readonly",
        ScrollTrigger: "readonly",
        Lenis: "readonly",
        axe: "readonly",
      },
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    rules: {
      "no-empty": ["error", { allowEmptyCatch: true }],
      "no-unused-vars": ["error", { caughtErrors: "none" }],
    },
  },
]);
