// Vitest runs with `globals: true` (see vitest.config.ts), so test files use
// `describe`, `it`, `expect`, `vi`, ... without importing them. This tells
// TypeScript about those globals so `tsc` (and `next build`) can type-check
// the test suite.
/// <reference types="vitest/globals" />
