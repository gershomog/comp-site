import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  // Password checks are slow on purpose, more so while a build runs alongside.
  test: { include: ['tests/unit/**/*.test.{ts,tsx}'], globals: true, testTimeout: 20_000 },
});
