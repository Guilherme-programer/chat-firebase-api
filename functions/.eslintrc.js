module.exports = {
  root: true,
  env: {
    es6: true,
    node: true,
  },
  extends: [
    "eslint:recommended",
    "plugin:import/errors",
    "plugin:import/warnings",
    "plugin:import/typescript",
    "google",
    "plugin:@typescript-eslint/recommended",
  ],
  parser: "@typescript-eslint/parser",
  parserOptions: {
    // Configura para ler os arquivos tsconfig para regras baseadas em tipos
    project: ["tsconfig.json"],
    sourceType: "module",
  },
  ignorePatterns: [
    "/lib/**/*", // Ignora arquivos compilados.
  ],
  plugins: [
    "@typescript-eslint",
    "import",
  ],
  rules: {
    "quotes": ["error", "double"],
    "import/no-unresolved": 0,
    "indent": ["error", 2],
    "require-jsdoc": 0,
    "max-len": ["error", { "code": 120 }],
    "object-curly-spacing": ["error", "always"],
    "semi": ["error", "always"],
    "@typescript-eslint/no-explicit-any": 0,
    "camelcase": 0, // Desabilita a verificação de camelcase para lidar com propriedades JSON/DB
  },
};