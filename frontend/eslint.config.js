
import js from "@eslint/js";
import globals from "globals";

export default [
  {
    ...js.configs.recommended,
    rules: {
      ...js.configs.recommended.rules,
      "no-unused-vars": "off"
    }
  },
  {
    files: ["src/**/*.js", "src/**/*.jsx"],
    languageOptions: {
      globals: globals.browser,
      parserOptions: {
        ecmaVersion: "latest",
        sourceType: "module",
        ecmaFeatures: { jsx: true }
      }
    }
  }
];
