import { chromium } from "playwright";

const url = process.argv[2] ?? "http://localhost:3100";

const browser = await chromium.launch({ args: ["--use-angle=d3d11"] });
const context = await browser.newContext({
  viewport: { width: 412, height: 823 },
  deviceScaleFactor: 2.625,
  isMobile: true,
  hasTouch: true,
  colorScheme: "dark",
  userAgent:
    "Mozilla/5.0 (Linux; Android 11; Moto G Power) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36",
});
const page = await context.newPage();
const client = await context.newCDPSession(page);

await client.send("Network.enable");
await client.send("Network.emulateNetworkConditions", {
  offline: false,
  latency: 150,
  downloadThroughput: (1.6 * 1024 * 1024) / 8,
  uploadThroughput: (750 * 1024) / 8,
});
await client.send("Emulation.setCPUThrottlingRate", { rate: 4 });

await page.addInitScript(() => {
  window.__t = { lcp: [], fontsReady: null, fontCheck: [], paints: [] };
  new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) {
      window.__t.lcp.push({ t: Math.round(entry.startTime), size: entry.size, cls: entry.element && entry.element.className });
    }
  }).observe({ type: "largest-contentful-paint", buffered: true });
  new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) {
      if (entry.name === "first-contentful-paint")
        window.__t.paints.push({ t: Math.round(entry.startTime), size: entry.size });
    }
  }).observe({ type: "largest-contentful-paint", buffered: true });
  document.fonts.ready.then(() => {
    window.__t.fontsReady = Math.round(performance.now());
  });
  setInterval(() => {
    window.__t.fontCheck.push([
      Math.round(performance.now()),
      document.fonts.check('16px Inter'),
      document.fonts.check('16px "JetBrains Mono"'),
    ]);
    if (window.__t.fontCheck.length > 40) window.__t.fontCheck.shift();
  }, 500);
});

await page.goto(url, { waitUntil: "load" });
await page.waitForTimeout(9000);

const data = await page.evaluate(() => ({
  lcp: window.__t.lcp,
  fontsReady: window.__t.fontsReady,
  load: Math.round(performance.getEntriesByType("navigation")[0].loadEventEnd),
  fontCheck: window.__t.fontCheck.filter((row, index) => index % 2 === 0),
}));

console.log(JSON.stringify(data, null, 1));
await browser.close();
