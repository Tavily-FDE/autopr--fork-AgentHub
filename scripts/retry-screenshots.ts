import { chromium } from "@playwright/test";
import path from "path";

const BASE_URL = "http://localhost:3000";
const OUTPUT_DIR = path.resolve(__dirname, "../screenshots");

const PAGES = [
  { name: "03-agent-detail", url: "/agents/a1b2c3d4-0001-4000-8000-000000000001", wait: 3000 },
  { name: "04-marketplace", url: "/marketplace", wait: 3000 },
];

async function main() {
  const browser = await chromium.launch();
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 2,
  });

  for (const pageInfo of PAGES) {
    const page = await context.newPage();
    const url = `${BASE_URL}${pageInfo.url}`;
    console.log(`Retrying: ${pageInfo.name} (${url})`);

    try {
      await page.goto(url, { waitUntil: "domcontentloaded", timeout: 30000 });
      await page.waitForTimeout(pageInfo.wait);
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
}

main().catch(console.error);
