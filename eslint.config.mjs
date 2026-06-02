import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
  {
   rules: {
      "@typescript-eslint/no-explicit-any": "off",
      "@typescript-eslint/no-unused-vars": ["warn", {
        vars: "all",              // catch all unused variables
        args: "after-used",       // catch unused function arguments
        ignoreRestSiblings: false,
        varsIgnorePattern: "^_",  // ignore vars prefixed with _
        argsIgnorePattern: "^_",  // ignore args prefixed with _
      }],
      "no-unused-vars": "off",                        // disable base rule (TS rule handles it)
      "@next/next/no-img-element": "off",
      "react-hooks/exhaustive-deps": "warn",
      "@typescript-eslint/no-empty-object-type": "off",
    },
  },
]);

export default eslintConfig;