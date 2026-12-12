import { defineConfig } from "vitest/config";

export default defineConfig({
  server: { port: 5173, strictPort: true },
  // #region pages
  build: {
    // two pages: Unit 1's menu and Unit 3's basket
    rolldownOptions: {
      input: { menu: "index.html", basket: "basket.html" },
    },
  },
  // #endregion pages
  test: {
    environment: "jsdom",
    testTimeout: 30000,
    hookTimeout: 30000,
    globals: true,
    include: ["src/**/*.test.ts"],
    reporters: ["tree"],
    setupFiles: ["./src/setupTests.ts"],
  },
});
