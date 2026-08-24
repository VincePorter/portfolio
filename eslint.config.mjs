import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import prettier from "eslint-config-prettier/flat";
import { defineConfig, globalIgnores } from "eslint/config";
import globals from "globals";

const eslintConfig = defineConfig([
    {
        files: ["**/*.{js,mjs,cjs,ts,mts,cts,jsx,tsx}"],
        extends: ["js/recommended", "next/core-web-vitals", "next/typescript"],
        languageOptions: { globals: { ...globals.browser, ...globals.node } },
        rules: {
            "prefer-arrow-callback": "error",
            "prefer-template": "error",
            "no-unused-vars": "warn",
            "no-duplicate-imports": "error",
            semi: ["error", "always"],
            quotes: ["warn", "double"],
        },
    },
    ...nextVitals,
    ...nextTs,
    prettier,
    globalIgnores([
        ".idea/**",
        ".next/**",
        "node_modules",
        "out/**",
        "build/**",
        "next-env.d.ts",
        "*.svg",
    ]),
]);

export default eslintConfig;
