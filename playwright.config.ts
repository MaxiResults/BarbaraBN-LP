import { defineConfig, devices } from "@playwright/test";

// Roda contra o mesmo servidor que vai no Docker. Antes: npm run build
export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  use: { baseURL: "http://localhost:3100" },
  projects: [
    { name: "celular", use: { ...devices["Pixel 7"] } },
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
  ],
  webServer: {
    command: "cp -r .next/static .next/standalone/.next/ && PORT=3100 HOSTNAME=localhost node .next/standalone/server.js",
    url: "http://localhost:3100/metodo-alta",
    reuseExistingServer: false,
  },
});
