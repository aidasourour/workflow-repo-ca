import { defineConfig } from "@playwright/test";
import dotenv from "dotenv";

dotenv.config();

export default defineConfig({
  testDir: "./tests/e2e",
  use: {
    baseURL: "http://127.0.0.1:8080",
    browserName: "chromium",
    headless: true,
  },
  webServer: {
    command: "npx http-server . -a 127.0.0.1 -p 8080 -c-1",
    url: "http://127.0.0.1:8080",
    reuseExistingServer: false,
  },
});
