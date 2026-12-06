/**
 * CPU profile during page load, aggregated by function.
 *
 * Runs the same mobile emulation as perf-measure.mjs, records a Chrome CPU
 * profile for the first 6 seconds after navigation, and prints the functions
 * that consumed the most main-thread time.
 *
 * Usage: node scripts/perf-profile.mjs <url> <label> [outDir]
 */

import { chromium } from "playwright";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const url = process.argv[2];
const label = process.argv[3] ?? "profile";
const outDir = process.argv[4] ?? "perf";

if (!url) {
  console.error("Usage: node scripts/perf-profile.mjs <url> <label> [outDir]");
  process.exit(1);
}

const browser = await chromium.launch();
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

await client.send("Profiler.enable");
await client.send("Profiler.setSamplingInterval", { interval: 500 });
await client.send("Profiler.start");

await page.goto(url, { waitUntil: "load", timeout: 90000 });
await page.waitForTimeout(5000);

const { profile } = await client.send("Profiler.stop");

const nodes = new Map();
for (const node of profile.nodes) nodes.set(node.id, node);

const selfTime = new Map();
const deltas = profile.timeDeltas;
const samples = profile.samples;
for (let index = 0; index < samples.length; index += 1) {
  const id = samples[index];
  const delta = deltas[index] ?? 0;
  selfTime.set(id, (selfTime.get(id) ?? 0) + delta);
}

const rows = [];
for (const [id, micros] of selfTime) {
  const node = nodes.get(id);
  if (!node) continue;
  const frame = node.callFrame;
  const name = frame.functionName || "(anonymous)";
  const file = (frame.url || "").replace(/^https?:\/\/[^/]+/, "").split("?")[0];
  rows.push({ name, file, ms: micros / 1000, line: frame.lineNumber + 1 });
}

const grouped = new Map();
for (const row of rows) {
  const key = `${row.name} ${row.file}`;
  const current = grouped.get(key) ?? { name: row.name, file: row.file, ms: 0, line: row.line };
  current.ms += row.ms;
  grouped.set(key, current);
}

const top = [...grouped.values()].sort((a, b) => b.ms - a.ms).slice(0, 30);
const total = rows.reduce((sum, row) => sum + row.ms, 0);

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, `${label}.json`), JSON.stringify({ label, url, totalMs: total, top }, null, 2));

console.log(`\n${label}  ${url}`);
console.log(`profiled ${total.toFixed(0)} ms of main-thread samples`);
console.log("top self time:");
for (const row of top) {
  console.log(`  ${row.ms.toFixed(0).padStart(6)} ms  ${row.name.slice(0, 42).padEnd(42)} ${row.file.slice(0, 60)}`);
}
console.log(`\nwrote ${join(outDir, `${label}.json`)}`);

await browser.close();
