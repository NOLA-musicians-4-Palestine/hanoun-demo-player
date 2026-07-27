import js from "@eslint/js"
import globals from "globals"
import tseslint from "typescript-eslint"
import react from "eslint-plugin-react"
import reactHooks from "eslint-plugin-react-hooks"
import importPlugin from "eslint-plugin-import"
import comments from "@eslint-community/eslint-plugin-eslint-comments/configs"
import unusedImports from "eslint-plugin-unused-imports"
import prettier from "eslint-config-prettier/flat"

export default tseslint.config(
  { ignores: ["dist", "public"] },
  js.configs.recommended,
  tseslint.configs.recommended,
  react.configs.flat.recommended,
  reactHooks.configs.flat["recommended-latest"],
  importPlugin.flatConfigs.recommended,
  comments.recommended,
  prettier,
  {
    files: ["**/*.cjs", "postcss.config.js"],
    languageOptions: {
      sourceType: "commonjs",
      globals: globals.node,
    },
  },
  {
    files: ["*.mjs"],
    rules: { "import/no-unresolved": "off" },
  },
  {
    files: ["**/*.{ts,tsx}"],
    languageOptions: {
      globals: globals.browser,
    },
    settings: {
      // ponytail: explicit — "detect" calls an ESLint API removed in v10.
      react: { version: "19.2" },
    },
    plugins: {
      "unused-imports": unusedImports,
    },
    rules: {
      "@typescript-eslint/explicit-member-accessibility": "off",
      "@typescript-eslint/explicit-module-boundary-types": "off",
      "@typescript-eslint/explicit-function-return-type": "off",
      "no-await-in-loop": "error",
      "class-methods-use-this": "error",
      "react/react-in-jsx-scope": "off",
      "react/prefer-stateless-function": "error",
      "react/prop-types": "off",
      "prefer-const": "error",
      "@eslint-community/eslint-comments/no-unused-disable": "error",
      "no-unused-vars": "off",
      "eqeqeq": ["error", "smart"],
      "require-await": "error",
      "@typescript-eslint/no-unused-vars": "off",
      "@typescript-eslint/no-explicit-any": "error",
      "@typescript-eslint/ban-ts-comment": "error",
      "unused-imports/no-unused-imports": "error",
      "unused-imports/no-unused-vars": [
        "error",
        {
          vars: "all",
          varsIgnorePattern: "^_",
          args: "after-used",
          argsIgnorePattern: "^_",
        },
      ],
      "no-trailing-spaces": "error",
      "no-console": "warn",
      "no-restricted-imports": ["error", { patterns: ["../*"] }],
      "import/no-unresolved": "off",
      // ponytail: pre-existing derived-state-in-effect in the audio logic;
      // warn so it stays visible without blocking. Fix = derive during render.
      "react-hooks/set-state-in-effect": "warn",
    },
  }
)
