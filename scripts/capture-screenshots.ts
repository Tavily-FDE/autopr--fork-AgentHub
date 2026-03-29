import { chromium } from "@playwright/test";
import path from "path";

const BASE_URL = "http://localhost:3000";
const OUTPUT_DIR = path.resolve(__dirname, "../screenshots");

const PAGES = [
  { name: "01-dashboard", url: "/dashboard", wait: 2000 },
  { name: "02-agents-list", url: "/agents", wait: 1500 },
  { name: "03-agent-detail", url: "/agents/a1b2c3d4-0001-4000-8000-000000000001", wait: 1500 },
  { name: "04-marketplace", url: "/marketplace", wait: 1500 },
  { name: "05-marketplace-bundle", url: "/marketplace/bundle-0001", wait: 1500 },
  { name: "06-creator", url: "/creator", wait: 1500 },
  { name: "07-companies", url: "/companies", wait: 1500 },
  { name: "08-leaderboard", url: "/leaderboard", wait: 1500 },
  { name: "09-analytics", url: "/analytics", wait: 1500 },
  { name: "10-playground", url: "/playground", wait: 1500 },
  { name: "11-ab-test", url: "/agents/a1b2c3d4-0001-4000-8000-000000000001/ab-test", wait: 1500 },
  { name: "12-knowledge-base", url: "/agents/a1b2c3d4-0001-4000-8000-000000000001/knowledge", wait: 1500 },
  { name: "13-activity", url: "/activity", wait: 1500 },
  { name: "14-integrations", url: "/settings/integrations", wait: 1500 },
  { name: "15-team", url: "/settings/team", wait: 1500 },
  { name: "16-onboarding", url: "/onboarding", wait: 1500 },
];

async function main() {
  console.log("Launching browser...");
  const browser = await chromium.launch();
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 2, // Retina-quality screenshots
  });

  for (const pageInfo of PAGES) {
    const page = await context.newPage();
    const url = `${BASE_URL}${pageInfo.url}`;
    console.log(`Capturing: ${pageInfo.name} (${url})`);

    try {
      await page.goto(url, { waitUntil: "networkidle", timeout: 15000 });
      if (pageInfo.wait) {
        await page.waitForTimeout(pageInfo.wait);
      }
      await page.screenshot({
        path: path.join(OUTPUT_DIR, `${pageInfo.name}.png`),
        fullPage: true,
      });
      console.log(`  ✓ Saved ${pageInfo.name}.png`);
    } catch (err) {
      console.error(`  ✗ Failed ${pageInfo.name}:`, (err as Error).message);
    }

    await page.close();
  }

  await browser.close();
  console.log("\nDone! Screenshots saved to screenshots/");
}

main().catch(console.error);
