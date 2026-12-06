import { chromium } from "playwright";

const URL = process.argv[2] ?? "http://localhost:3100";
const browser = await chromium.launch({ args: ["--use-angle=d3d11"] });

const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, colorScheme: "dark" });
await page.goto(URL, { waitUntil: "load" });

// Wait until hydration actually happened: the nav adds .scrolled on scroll.
await page.evaluate(() => window.scrollTo(0, 200));
await page.waitForSelector(".nav.scrolled", { timeout: 10000 });
await page.evaluate(() => window.scrollTo(0, 0));

const hero = await page.evaluate(() => {
  const badge = document.querySelector(".hero-badge");
  const actions = document.querySelectorAll(".hero-actions a");
  const cursor = document.querySelector(".hero-title .cursor");
  return {
    titleLabel: document.querySelector(".hero-title")?.getAttribute("aria-label"),
    badgeTag: badge?.tagName,
    badgeHref: badge?.getAttribute("href"),
    actionTags: [...actions].map((a) => a.tagName),
    actionHrefs: [...actions].map((a) => a.getAttribute("href")),
    cursorColor: cursor ? getComputedStyle(cursor).backgroundColor : null,
  };
});

const visible = () =>
  page.$$eval("[data-project-card]", (els) =>
    els.filter((el) => getComputedStyle(el).display !== "none").map((el) => el.dataset.category)
  );

const all = await visible();
await page.getByRole("button", { name: "Featured", exact: true }).click();
await page.waitForTimeout(400);
const featured = await visible();
await page.getByRole("button", { name: "Enterprise", exact: true }).click();
await page.waitForTimeout(400);
const enterprise = await visible();
await page.getByRole("button", { name: "All", exact: true }).click();
await page.waitForTimeout(400);
const backToAll = await visible();

const navHrefs = await page.$$eval(".nav-links a", (els) => els.map((el) => el.getAttribute("href")));
const form = await page.evaluate(() => ({
  fields: document.querySelectorAll(".contact-form input, .contact-form textarea").length,
  submit: Boolean(document.querySelector(".contact-form button[type=submit]")),
}));

await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
await page.waitForTimeout(1500);
const revealCount = await page.$$eval(".reveal", (els) => ({
  total: els.length,
  visible: els.filter((el) => el.classList.contains("visible")).length,
}));

const mobile = await browser.newPage({
  viewport: { width: 390, height: 844 },
  isMobile: true,
  hasTouch: true,
  colorScheme: "dark",
});
await mobile.goto(URL, { waitUntil: "load" });
await mobile.click(".hamburger");
await mobile.waitForTimeout(400);
const menuOpen = await mobile.$eval(".mobile-menu", (el) => el.classList.contains("open"));
const bodyLock = await mobile.evaluate(() => document.body.style.overflow);
await mobile.click(".mobile-menu a[href='#about']");
await mobile.waitForTimeout(600);
const menuClosed = await mobile.$eval(".mobile-menu", (el) => !el.classList.contains("open"));
const bodyUnlocked = await mobile.evaluate(() => document.body.style.overflow === "");

console.log(
  JSON.stringify(
    {
      hero,
      navHrefs,
      form,
      filter: {
        all: all.length,
        featured: featured.length,
        enterprise: enterprise,
        backToAll: backToAll.length,
      },
      revealCount,
      mobile: { menuOpen, bodyLock, menuClosed, bodyUnlocked },
    },
    null,
    1
  )
);

await browser.close();
