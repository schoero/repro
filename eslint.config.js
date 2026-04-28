import eslintParserHTML from "@html-eslint/parser";
import eslintPluginBetterTailwindcss from "eslint-plugin-better-tailwindcss";

export default {
    files: ["packages/app/**/*.html"],
    languageOptions: {
      parser: eslintParserHTML
    },
    plugins: {
      "better-tailwindcss": eslintPluginBetterTailwindcss,
    },
    rules: {
      ...eslintPluginBetterTailwindcss.configs["recommended-error"].rules,
    },
    settings: {
      "better-tailwindcss": {
        cwd: "./packages/app",
        entryPoint: "./src/globals.css",
        detectComponentClasses: true,
      },
    },
  }