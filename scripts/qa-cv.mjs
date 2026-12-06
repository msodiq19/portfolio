import { chromium } from "playwright";

const URL = process.argv[2] ?? "http://localhost:3100";
const CSS =
  "#about,#experience,#projects,#blog,#contact{content-visibility:auto;contain-intrinsic-size:auto 1000px}";

const browser = await chromium.launch({ args: ["--use-angle=d3d11"] });

async function run(label, viewport, onPage) {
  const page = await browser.newPage({ viewport, colorScheme: "dark" });
  await page.goto(URL, { waitUntil: "load" });
  await page.addStyleTag({ content: CSS });
  await page.waitForTimeout(300);
  const result = await onPage(page);
  return { label, ...result };
}

const desktop = await run("desktop", { width: 1440, height: 900 }, async (page) => {
  const before = await page.evaluate(() => ({
    height: document.documentElement.scrollHeight,
    contactTop: document.querySelector("#contact").getBoundingClientRect().top,
  }));

  await page.getByRole("link", { name: "Contact", exact: true }).first().click();
  await page.waitForTimeout(1800);
  const afterContact = await page.evaluate(() => {
    const el = document.querySelector("#contact");
    return {
      top: Math.round(el.getBoundingClientRect().top),
      revealVisible: el.querySelector(".reveal")?.classList.contains("visible") ?? null,
      scrollY: Math.round(window.scrollY),
      height: document.documentElement.scrollHeight,
    };
  });

  await page.getByRole("link", { name: "Projects", exact: true }).first().click();
  await page.waitForTimeout(1800);
  const afterProjects = await page.evaluate(() => {
    const el = document.querySelector("#projects");
    return {
      top: Math.round(el.getBoundingClientRect().top),
      revealVisible: el.querySelector(".reveal")?.classList.contains("visible") ?? null,
      scrollY: Math.round(window.scrollY),
      height: document.documentElement.scrollHeight,
    };
  });

  return { before, afterContact, afterProjects };
});

const mobile = await run("mobile", { width: 390, height: 844 }, async (page) => {
  const before = await page.evaluate(() => document.documentElement.scrollHeight);
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page.waitForTimeout(1200);
  const atBottom = await page.evaluate(() => ({
    scrollY: Math.round(window.scrollY),
    height: document.documentElement.scrollHeight,
    atBottom: Math.abs(window.scrollY + window.innerHeight - document.documentElement.scrollHeight) < 4,
  }));
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(600);
  const back = await page.evaluate(() => ({
    scrollY: Math.round(window.scrollY),
    height: document.documentElement.scrollHeight,
  }));
  return { before, atBottom, back };
});

console.log(JSON.stringify([desktop, mobile], null, 1));
await browser.close();
