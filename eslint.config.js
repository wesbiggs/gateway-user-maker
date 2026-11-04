import js from "@eslint/js";
import tseslint from "typescript-eslint";
import prettierRecommended from "eslint-plugin-prettier/recommended";
import globals from "globals";

export default tseslint.config(
  { ignores: ["dist/", "**/*.map", "**/*.d.ts"] },
  js.configs.recommended,
  tseslint.configs.recommended,
  prettierRecommended,
  {
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: globals.node,
    },
    rules: {
      semi: ["error", "always"],
      quotes: ["error", "double", { avoidEscape: true }],
      "no-use-before-define": "off",
      "no-unused-vars": "off",
      "no-var": "error",
      "id-length": [
        "error",
        {
          exceptionPatterns: ["[i-k]", "e", "c", "x", "y", "r", "s", "v"],
          properties: "never",
        },
      ],
    },
  },
);
