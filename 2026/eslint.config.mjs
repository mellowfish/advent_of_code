import js from "@eslint/js";
import prettier from "eslint-config-prettier";
import { defineConfig } from "eslint/config";
import tseslint from "typescript-eslint";

export default defineConfig(
  {
    ignores: ["**/coverage/**", "**/node_modules/**"],
  },
  js.configs.recommended,
  tseslint.configs.recommended,
  {
    rules: {
      // Allow intentionally-unused args/vars to be marked with a leading
      // underscore (e.g. `_error` we deliberately discard).
      "@typescript-eslint/no-unused-vars": [
        "error",
        { argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
      ],
      // A ternary is tolerated where it is genuinely the clearest form; a
      // nested one never is.
      "no-nested-ternary": "error",
      // TS `private` is erased at compile time; `#` is enforced at runtime.
      "no-restricted-syntax": [
        "error",
        {
          selector: '[accessibility="private"]',
          message:
            "Use a # private member instead: TypeScript's `private` is erased at compile time, # is enforced at runtime.",
        },
      ],
    },
  },
  prettier,
);
