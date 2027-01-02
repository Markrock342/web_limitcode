import { readdirSync } from "node:fs";
import { expect, test } from "@playwright/test";
import { SITE_URL } from "../src/lib/seo";
import { ERP_SERVICE_PATH, erpServiceCopy } from "../src/lib/erp-service";
import { ERP_GUIDE_DATE, ERP_GUIDE_PATH, erpGuideCopy } from "../src/lib/erp-guide";
import { ERP_CHECKLIST_PATH, erpBuyerCopy } from "../src/lib/erp-buyers";
import { MODULE_GROUPS, PACKAGE_IDS } from "../src/lib/factory-pricing";
import { AI_MODELS, LIVE_DEMOS, FACTORY_ERP_AI_PATH, FACTORY_ERP_AI_VIDEO, factoryErpAiCopy } from "../src/lib/factory-erp-ai";
import { CASE_STUDIES, CASE_STUDIES_PATH, caseStudyPath } from "../src/lib/case-studies";
import { PURCHASE_ORDERS, QUOTATIONS, SALES_ORDERS, SHIPMENTS, SOURCING_PROJECTS } from "../src/components/demos/erp/data/docs";

test("homepage exposes the primary service in HTML without JavaScript", async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
  try {
    const page = await context.newPage();
    await page.goto("/");
    await expect(page.locator("h1")).toContainText("ระบบ ERP");
    await expect(page.locator('a[href="/services/erp"]').first()).toBeAttached();
  } finally {
    await context.close();
  }
});

test("ERP service is indexable with a self canonical and truthful service schema", async ({ page }) => {
  await page.goto(ERP_SERVICE_PATH);
  await expect(page.locator("h1")).toContainText(erpServiceCopy.th.heading);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `${SITE_URL}${ERP_SERVICE_PATH}`);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /^index, follow/);
  const schemas = await page.locator('script[type="application/ld+json"]').allTextContents();
  const nodes = schemas.flatMap((value) => [JSON.parse(value)].flat());
  const service = nodes.find((node) => node["@type"] === "Service");
  expect(service.url).toBe(`${SITE_URL}${ERP_SERVICE_PATH}`);
  expect(service.provider["@id"]).toBe(`${SITE_URL}/#organization`);
  expect(service).not.toHaveProperty("aggregateRating");
  await expect(page.getByText(erpServiceCopy.th.demoCaption, { exact: true })).toBeVisible();
  await expect(page.getByRole("table", { name: erpServiceCopy.th.modulesTitle, exact: true }).locator("tbody tr")).toHaveCount(6);
  await page.locator("details summary").first().click();
  await expect(page.locator("details[open]")).toContainText(erpServiceCopy.th.faq[0].a);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test("factory ERP + AI page is indexable, plays the intro video and names the AI models", async ({ page, request }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto(FACTORY_ERP_AI_PATH);
  const copy = factoryErpAiCopy.th;
  await expect(page.locator("h1")).toContainText(copy.heading);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `${SITE_URL}${FACTORY_ERP_AI_PATH}`);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /^index, follow/);
  const video = page.getByTestId("factory-erp-ai-video");
  await expect(video).toHaveAttribute("preload", "none");
  await expect(video.locator("source")).toHaveAttribute("src", FACTORY_ERP_AI_VIDEO);
  const file = await request.get(FACTORY_ERP_AI_VIDEO);
  expect(file.ok()).toBe(true);
  expect(file.headers()["content-type"]).toContain("video/mp4");
  for (const model of AI_MODELS) await expect(page.locator("main").getByText(model.name, { exact: true }).first()).toBeVisible();
  await expect(page.locator("details")).toHaveCount(copy.faq.length);
  for (const demo of LIVE_DEMOS) {
    const link = page.locator(`section[aria-labelledby="factory-demos"] a[href="${demo.url}"]`);
    await expect(link).toHaveAttribute("target", "_blank");
    await expect(link).toHaveAttribute("rel", /noopener/);
  }
  const table = page.getByTestId("factory-pricing-table");
  await expect(table.locator("thead th")).toHaveCount(PACKAGE_IDS.length + 1);
  await expect(table.locator("tbody th[scope=row]")).toHaveCount(MODULE_GROUPS.reduce((n, g) => n + g.rows.length, 0));
  await expect(page.locator("#pricing-packages").getByText("49,000", { exact: true }).first()).toBeVisible();
  await page.locator("#factory-ai").scrollIntoViewIfNeeded();
  await expect(page.locator('section[aria-labelledby="factory-ai"] figure')).toBeVisible();
  expect(errors).toEqual([]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test("ERP + AI is reachable from the navbar, homepage spotlight and footer", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(`#erp-ai a[href="${FACTORY_ERP_AI_PATH}"]`)).toBeAttached();
  await expect(page.locator(`footer a[href="${FACTORY_ERP_AI_PATH}"]`)).toBeAttached();
  const menu = page.getByRole("button", { name: "เมนู" });
  if (await menu.isVisible()) await menu.click();
  await page.locator(`header a[href="${FACTORY_ERP_AI_PATH}"]:visible, [data-testid="nav-mobile"] a[href="${FACTORY_ERP_AI_PATH}"]:visible`).first().click();
  await expect(page).toHaveURL(new RegExp(`${FACTORY_ERP_AI_PATH}$`));
  await expect(page.locator("h1")).toContainText(factoryErpAiCopy.th.heading);
});

test("sitemap contains canonical marketing pages instead of demo accounts and forms", async ({ request }) => {
  const response = await request.get("/sitemap.xml");
  expect(response.ok()).toBe(true);
  const xml = await response.text();
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
  expect(urls).toContain(`${SITE_URL}${ERP_SERVICE_PATH}`);
  expect(urls).toContain(`${SITE_URL}${ERP_GUIDE_PATH}`);
  expect(urls).toContain(`${SITE_URL}${FACTORY_ERP_AI_PATH}`);
  expect(urls).toContain(`${SITE_URL}${CASE_STUDIES_PATH}`);
  for (const study of CASE_STUDIES) expect(urls).toContain(`${SITE_URL}${caseStudyPath(study.slug)}`);
  expect(urls).toHaveLength(11);
  expect(urls.every((value) => new URL(value).origin === SITE_URL)).toBe(true);
  expect(xml).not.toMatch(/\/demo\/|\/quotation\/|<lastmod>/);
});

test("every sitemap page is indexable and names itself as the canonical", async ({ request }) => {
  const xml = await (await request.get("/sitemap.xml")).text();
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
  expect(urls.length).toBeGreaterThan(0);
  for (const url of urls) {
    const html = await (await request.get(new URL(url).pathname)).text();
    expect(html.match(/<link rel="canonical" href="([^"]*)"/)?.[1], url).toBe(url);
    expect(html.match(/<meta name="robots" content="([^"]*)"/)?.[1], url).toMatch(/^index, follow/);
  }
});

test("quotations are not published on the site", async ({ request }) => {
  expect((await request.get("/quotation")).status()).toBe(404);
});

test("search bots may load public JS and CSS while API paths stay excluded", async ({ request }) => {
  const response = await request.get("/robots.txt");
  const robots = await response.text();
  expect(response.ok()).toBe(true);
  expect(robots).toContain("User-Agent: *\nAllow: /");
  expect(robots).not.toContain("Disallow: /_next/");
  expect(robots).not.toContain("Disallow: /demo/");
  expect(robots).toContain("Disallow: /api/");
  expect(robots).toContain(`Sitemap: ${SITE_URL}/sitemap.xml`);
});

test("demo screens stay usable but explicitly opt out of search indexing", async ({ page }) => {
  await page.goto("/demo/erp/login");
  await expect(page.locator("h1")).toBeVisible();
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  await expect(page.locator('meta[name="googlebot"]')).toHaveAttribute("content", /noindex/);
  await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);
});

test("every demo screen opts out of search indexing", async ({ request }) => {
  // Read from the routes on disk, so a new demo screen is covered without touching this test.
  const paths = readdirSync("src/app/demo", { recursive: true, encoding: "utf8" })
    .filter((file) => file.endsWith("page.tsx") && !file.includes("["))
    .map((file) => `/demo/${file.replace(/\([^)]+\)\//g, "").replace(/\/?page\.tsx$/, "")}`);
  expect(paths.length).toBeGreaterThan(100);
  const indexable = await Promise.all(
    paths.map(async (path) => {
      const html = await (await request.get(path)).text();
      const optedOut = /<meta name="robots" content="noindex/.test(html) && /<meta name="googlebot" content="noindex/.test(html);
      return optedOut && !html.includes('rel="canonical"') ? [] : [path];
    }),
  );
  expect(indexable.flat()).toEqual([]);
});

test("ERP walkthrough has its own canonical and shows the actual demo document chain", async ({ page }) => {
  await page.goto(ERP_GUIDE_PATH);
  await expect(page.locator("h1")).toHaveText(erpGuideCopy.th.title);
  await expect(page.getByText(erpGuideCopy.th.disclosure, { exact: true })).toBeVisible();
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `${SITE_URL}${ERP_GUIDE_PATH}`);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /^index, follow/);
  const sampleDocs = [SOURCING_PROJECTS[0], QUOTATIONS.find((item) => item.id === "q1")!, SALES_ORDERS.find((item) => item.id === "so1")!, PURCHASE_ORDERS.find((item) => item.id === "po1")!, SHIPMENTS.find((item) => item.id === "shp1")!];
  for (const doc of sampleDocs) await expect(page.locator("article ol")).toContainText(doc.number);
  const nodes = (await page.locator('script[type="application/ld+json"]').allTextContents()).flatMap((value) => [JSON.parse(value)].flat());
  const article = nodes.find((node) => node["@type"] === "Article");
  expect(article.datePublished).toBe(ERP_GUIDE_DATE);
  expect(article.url).toBe(`${SITE_URL}${ERP_GUIDE_PATH}`);
  for (const image of await page.locator("article figure img").all()) {
    await image.scrollIntoViewIfNeeded();
    await expect.poll(() => image.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true);
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test("ERP buyer comparison and downloadable checklist are usable without submitting data", async ({ page, request }) => {
  await page.goto(ERP_SERVICE_PATH);
  const table = page.getByRole("table", { name: erpBuyerCopy.th.title, exact: true });
  await expect(table.locator("tbody tr")).toHaveCount(5);
  const link = page.locator(`a[href="${ERP_CHECKLIST_PATH}"]`).first();
  await link.scrollIntoViewIfNeeded();
  await expect(link).toHaveAttribute("download", "");
  const [download] = await Promise.all([page.waitForEvent("download"), link.click()]);
  expect(download.suggestedFilename()).toBe("erp-project-checklist.csv");
  const response = await request.get(ERP_CHECKLIST_PATH);
  expect(response.ok()).toBe(true);
  const body = await response.body();
  expect([...body.subarray(0, 3)]).toEqual([0xef, 0xbb, 0xbf]);
  expect(body.toString("utf8")).toContain("SAMPLE-SKU-001");
  await expect(page.locator(`main a[href="${ERP_GUIDE_PATH}"]`)).toBeVisible();
});
