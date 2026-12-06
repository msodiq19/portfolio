/**
 * Mobile performance measurement for a URL.
 *
 * Emulates a mid-range Android on Fast 3G with 4x CPU throttling, which is
 * roughly Lighthouse's mobile default. Collects FCP, LCP, CLS, TBT, transfer
 * weight by resource type, the heaviest requests, and event timing for one
 * theme-toggle click.
 *
 * Usage: node scripts/perf-measure.mjs <url> <label> [outDir]
 */

import { chromium } from "playwright";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const url = process.argv[2];
const label = process.argv[3] ?? "run";
const outDir = process.argv[4] ?? "perf";

if (!url) {
  console.error("Usage: node scripts/perf-measure.mjs <url> <label> [outDir]");
  process.exit(1);
}

const browser = await chromium.launch({
  args:
    process.platform === "win32"
      ? ["--use-angle=d3d11", "--ignore-gpu-blocklist"]
      : ["--use-gl=angle", "--ignore-gpu-blocklist"],
});
const context = await browser.newContext({
  viewport: { width: 412, height: 823 },
  deviceScaleFactor: 2.625,
  isMobile: true,
  hasTouch: true,
  colorScheme: "dark",
  reducedMotion: process.env.PERF_REDUCED === "1" ? "reduce" : "no-preference",
  userAgent:
    "Mozilla/5.0 (Linux; Android 11; Moto G Power) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36",
});

const page = await context.newPage();

// Optional CSS override, injected into the document before it parses, so a
// hypothesis can be measured without a rebuild. Example:
//   PERF_CSS=".hero-orb{display:none}" node scripts/perf-measure.mjs ...
if (process.env.PERF_CSS) {
  await page.route("**/*", async (route) => {
    if (route.request().resourceType() !== "document") return route.continue();
    const response = await route.fetch();
    const html = (await response.text()).replace("</head>", `<style>${process.env.PERF_CSS}</style></head>`);
    return route.fulfill({ response, body: html });
  });
}

if (process.env.PERF_BLOCK_JS === "1") {
  await context.route("**/*", (route) =>
    route.request().resourceType() === "script" ? route.abort() : route.continue()
  );
}
const client = await context.newCDPSession(page);

await client.send("Network.enable");
await client.send("Network.emulateNetworkConditions", {
  offline: false,
  latency: 150,
  downloadThroughput: (1.6 * 1024 * 1024) / 8,
  uploadThroughput: (750 * 1024) / 8,
});
await client.send("Emulation.setCPUThrottlingRate", { rate: Number(process.env.PERF_CPU ?? 4) });

await page.addInitScript(() => {
  window.__perf = { lcp: null, lcpHistory: [], cls: 0, shifts: [], longTasks: [], errors: [] };

  try {
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        const el = entry.element;
        window.__perf.lcp = {
          t: Math.round(entry.startTime),
          size: entry.size,
          tag: el?.tagName ?? null,
          id: el?.id ?? null,
          className: typeof el?.className === "string" ? el.className.slice(0, 80) : null,
          src: el?.currentSrc ?? el?.src ?? null,
          text: (el?.innerText ?? "").replace(/\s+/g, " ").slice(0, 80),
        };
        window.__perf.lcpHistory.push(window.__perf.lcp);
      }
    }).observe({ type: "largest-contentful-paint", buffered: true });
  } catch {}

  try {
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        if (entry.hadRecentInput) continue;
        window.__perf.cls += entry.value;
        window.__perf.shifts.push({ v: Number(entry.value.toFixed(4)), t: Math.round(entry.startTime) });
      }
    }).observe({ type: "layout-shift", buffered: true });
  } catch {}

  try {
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        window.__perf.longTasks.push({ t: Math.round(entry.startTime), d: Math.round(entry.duration) });
      }
    }).observe({ type: "longtask", buffered: true });
  } catch {}

  window.__perf.events = [];
  try {
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        window.__perf.events.push({
          name: entry.name,
          ms: Math.round(entry.duration),
          delay: Math.round(entry.processingStart - entry.startTime),
        });
      }
    }).observe({ type: "event", durationThreshold: 16, buffered: true });
  } catch {}

  // Long Animation Frames split blocking time into script, style/layout and
  // paint, which plain longtask entries cannot.
  window.__perf.loaf = [];
  try {
    new PerformanceObserver((list) => {
      for (const frame of list.getEntries()) {
        if (frame.duration < 50) continue;
        window.__perf.loaf.push({
          t: Math.round(frame.startTime),
          d: Math.round(frame.duration),
          blocking: Math.round(frame.blockingDuration),
          render: Math.round(frame.renderStart ? frame.startTime + frame.duration - frame.renderStart : 0),
          styleLayout: Math.round(
            frame.styleAndLayoutStart ? frame.startTime + frame.duration - frame.styleAndLayoutStart : 0
          ),
          scripts: frame.scripts
            ? frame.scripts.slice(0, 3).map((script) => ({
                invoker: String(script.invoker || "").slice(0, 60),
                source: String(script.sourceURL || "").replace(/^https?:\/\/[^/]+/, "").slice(0, 90),
                ms: Math.round(script.duration),
                forced: Math.round(script.forcedStyleAndLayoutDuration || 0),
              }))
            : [],
        });
      }
    }).observe({ type: "long-animation-frame", buffered: true });
  } catch {}

  window.addEventListener("error", (event) => window.__perf.errors.push(String(event.message)));
});

const response = await page.goto(url, { waitUntil: "load", timeout: 90000 });
const status = response?.status() ?? 0;

// Let late layout shifts and lazy work settle.
await page.waitForTimeout(4000);

// One interaction, for event timing (a proxy for INP). The theme toggle is
// clicked from script so it runs whether or not it is visible at this width.
let interactionError = null;
try {
  const clicked = await page.evaluate(() => {
    const button = document.querySelector('button[aria-label*="mode"]');
    if (!button) return false;
    button.click();
    return true;
  });
  if (!clicked) throw new Error("theme toggle not found");
  await page.waitForTimeout(600);
} catch (error) {
  interactionError = String(error).slice(0, 160);
}

const data = await page.evaluate(() => {
  const nav = performance.getEntriesByType("navigation")[0] ?? {};
  const resources = performance.getEntriesByType("resource");
  const paint = performance.getEntriesByType("paint").map((p) => ({ name: p.name, t: Math.round(p.startTime) }));

  const byType = {};
  const byExt = {};
  for (const resource of resources) {
    const type = resource.initiatorType || "other";
    byType[type] ??= { count: 0, transfer: 0, decoded: 0 };
    byType[type].count += 1;
    byType[type].transfer += resource.transferSize || 0;
    byType[type].decoded += resource.decodedBodySize || 0;

    const path = (() => {
      try { return new URL(resource.name).pathname; } catch { return resource.name; }
    })();
    const ext = (path.split(".").pop() || "?").toLowerCase().slice(0, 8);
    byExt[ext] ??= { count: 0, transfer: 0 };
    byExt[ext].count += 1;
    byExt[ext].transfer += resource.transferSize || 0;
  }

  const biggest = resources
    .map((resource) => ({
      url: resource.name.replace(location.origin, "").slice(0, 140),
      type: resource.initiatorType,
      transfer: resource.transferSize || 0,
      decoded: resource.decodedBodySize || 0,
      ms: Math.round(resource.duration),
      start: Math.round(resource.startTime),
    }))
    .sort((a, b) => b.transfer - a.transfer)
    .slice(0, 15);

  const events = performance
    .getEntriesByType("event")
    .filter((event) => event.duration > 0)
    .map((event) => ({ name: event.name, ms: Math.round(event.duration), delay: Math.round(event.processingStart - event.startTime) }))
    .sort((a, b) => b.ms - a.ms)
    .slice(0, 8);

  const totalTransfer =
    (nav.transferSize || 0) + resources.reduce((sum, resource) => sum + (resource.transferSize || 0), 0);

  return {
    ttfb: Math.round(nav.responseStart || 0),
    nav: {
      redirectCount: nav.redirectCount ?? null,
      protocol: nav.nextHopProtocol ?? null,
      dns: Math.round((nav.domainLookupEnd || 0) - (nav.domainLookupStart || 0)),
      connect: Math.round((nav.connectEnd || 0) - (nav.connectStart || 0)),
      tls: Math.round((nav.secureConnectionStart || 0) > 0 ? (nav.connectEnd || 0) - nav.secureConnectionStart : 0),
      request: Math.round((nav.responseStart || 0) - (nav.requestStart || 0)),
      response: Math.round((nav.responseEnd || 0) - (nav.responseStart || 0)),
    },
    fcp: Math.round(paint.find((p) => p.name === "first-contentful-paint")?.t ?? 0),
    domContentLoaded: Math.round(nav.domContentLoadedEventEnd || 0),
    load: Math.round(nav.loadEventEnd || 0),
    docTransfer: nav.transferSize || 0,
    docDecoded: nav.decodedBodySize || 0,
    totalTransfer,
    requestCount: resources.length,
    domNodes: document.getElementsByTagName("*").length,
    htmlBytes: document.documentElement.outerHTML.length,
    lcp: window.__perf.lcp,
    lcpHistory: window.__perf.lcpHistory,
    cls: Number(window.__perf.cls.toFixed(4)),
    shifts: window.__perf.shifts,
    tbt: window.__perf.longTasks.reduce((sum, task) => sum + Math.max(0, task.d - 50), 0),
    longTasks: window.__perf.longTasks,
    loaf: window.__perf.loaf,
    byType,
    byExt,
    biggest,
    events,
    eventEntries: window.__perf.events,
    errors: window.__perf.errors,
  };
});

const result = {
  label,
  url,
  status,
  measuredAt: new Date().toISOString(),
  renderer: await page.evaluate(() => {
    const gl = document.createElement("canvas").getContext("webgl");
    const ext = gl?.getExtension("WEBGL_debug_renderer_info");
    return ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : "unknown";
  }),
  device: "Moto G Power, 412x823 @2.625, 4x CPU, Fast 3G (1.6 Mbps / 750 kbps, 150 ms RTT)",
  interactionError,
  ...data,
};

mkdirSync(outDir, { recursive: true });
const file = join(outDir, `${label}.json`);
writeFileSync(file, JSON.stringify(result, null, 2));

const kb = (bytes) => `${(bytes / 1024).toFixed(1)} KB`;

console.log(`\n${label}  ${url}`);
console.log(`status ${status} | TTFB ${result.ttfb} ms | FCP ${result.fcp} ms | LCP ${result.lcp?.t ?? "?"} ms | CLS ${result.cls} | TBT ${result.tbt} ms`);
console.log(`requests ${result.requestCount} | total ${kb(result.totalTransfer)} (doc ${kb(result.docTransfer)}) | JS ${kb(result.byType.script?.transfer ?? 0)} | images ${kb(result.byType.img?.transfer ?? 0)}`);
console.log("by type:", Object.entries(result.byType).map(([k, v]) => `${k} ${v.count}/${kb(v.transfer)}`).join(", "));
console.log("LCP element:", result.lcp);
console.log("interaction:", result.events.slice(0, 3), interactionError ?? "");
console.log("top requests:");
for (const row of result.biggest.slice(0, 8)) {
  console.log(`  ${kb(row.transfer).padStart(9)}  ${String(row.ms).padStart(5)} ms  ${row.type.padEnd(8)} ${row.url}`);
}
console.log(`\nwrote ${file}`);

await browser.close();
