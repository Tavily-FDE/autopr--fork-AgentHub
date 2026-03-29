import { chromium } from "@playwright/test";
import path from "path";

const BASE_URL = "http://localhost:3000";
const OUTPUT_DIR = path.resolve(__dirname, "../screenshots");

const PAGES = [
  { name: "01-dashboard", url: "/dashboard" },
  { name: "02-agents-list", url: "/agents" },
  { name: "03-agent-detail", url: "/agents/a1b2c3d4-0001-4000-8000-000000000001" },
  { name: "04-marketplace", url: "/marketplace" },
  { name: "05-marketplace-bundle", url: "/marketplace/bundle-0001" },
  { name: "06-creator", url: "/creator" },
  { name: "07-companies", url: "/companies" },
  { name: "08-leaderboard", url: "/leaderboard" },
  { name: "09-analytics", url: "/analytics" },
  { name: "10-playground", url: "/playground" },
  { name: "11-ab-test", url: "/agents/a1b2c3d4-0001-4000-8000-000000000001/ab-test" },
  { name: "12-knowledge-base", url: "/agents/a1b2c3d4-0001-4000-8000-000000000001/knowledge" },
  { name: "13-activity", url: "/activity" },
  { name: "14-integrations", url: "/settings/integrations" },
  { name: "15-team", url: "/settings/team" },
  { name: "16-onboarding", url: "/onboarding" },
];

async function main() {
  console.log("Launching browser...");
  const browser = await chromium.launch({ headless: true });
  // Use a single page and reuse it to avoid overhead
  const page = await browser.newPage({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 2,
  });

  for (const pageInfo of PAGES) {
    const url = `${BASE_URL}${pageInfo.url}`;
    console.log(`Capturing: ${pageInfo.name}`);

    try {
      const resp = await page.goto(url, { waitUntil: "load", timeout: 120000 });
      console.log(`  Status: ${resp?.status()}`);
      // Wait for rendering
      await page.waitForTimeout(3000);

      await page.screenshot({
        path: path.join(OUTPUT_DIR, `${pageInfo.name}.png`),
        fullPage: false, // viewport only - faster and more reliable
        timeout: 60000,
      });
      console.log(`  Done: ${pageInfo.name}.png`);
    } catch (err) {
      console.error(`  FAILED ${pageInfo.name}:`, (err as Error).message.slice(0, 100));
    }
  }

  await browser.close();
  console.log("\nDone!");
}

main().catch(console.error);
