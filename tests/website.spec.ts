import { expect, test, type Locator, type Page } from "@playwright/test";
import { AI_MODELS, factoryErpAiCopy } from "../src/lib/factory-erp-ai";
import { dictionaries } from "../src/lib/i18n/messages";
import { PRESS_FEATURE } from "../src/lib/press";
import { CONTACT, LINE_URL, MESSENGER_URL } from "../src/lib/site";
import { navItems } from "../src/lib/nav-menu";

test.beforeEach(async ({ page }) => {
  await page.route("**/api/visitors", (route) => route.fulfill({ json: { visitors: 1234 } }));
  await page.route("**/_vercel/**", (route) => route.abort());
});

test("home loads without client errors or horizontal overflow", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  await expect(page.locator("h1")).toBeVisible();
  await expect(page.locator("#news-heading")).toHaveText(dictionaries.th.press.title);
  await expect(page.locator("html")).toHaveAttribute("lang", "th");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  expect(errors).toEqual([]);
});

test("news preserves the team photo, date, credits and original article link", async ({ page }) => {
  await page.goto("/#news");
  const news = page.locator("#news");
  const photo = news.locator("img").first();
  await photo.scrollIntoViewIfNeeded();
  await expect(photo).toHaveAttribute("alt", dictionaries.th.press.imageAlt);
  await expect.poll(() => photo.evaluate((image: HTMLImageElement) => image.complete && image.naturalWidth > 0)).toBe(true);
  await expect(news.locator("figcaption")).toContainText(PRESS_FEATURE.publisher);
  await expect(news.locator("time")).toHaveAttribute("datetime", PRESS_FEATURE.publishedAt);
  const source = news.getByRole("link", { name: dictionaries.th.press.readMore });
  await expect(source).toHaveAttribute("href", PRESS_FEATURE.url);
  await expect(source).toHaveAttribute("target", "_blank");
  await expect(source).toHaveAttribute("rel", /noopener/);
});

test("news navigation from the footer works without a duplicate hash", async ({ page }) => {
  await page.goto("/");
  await page.locator("footer").getByRole("link", { name: dictionaries.th.nav.news, exact: true }).click();
  await expect(page).toHaveURL(/\/#news$/);
  await expect(page.locator("#news-heading")).toBeInViewport();
});

test("desktop navbar has six top-level items, dropdowns reveal every section, and Messenger is one tap away", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const header = page.locator("header").first();
  await expect(header.locator(`a[href="${MESSENGER_URL}"]`).first()).toBeVisible();
  const desktop = page.getByTestId("nav-desktop");
  await expect(desktop.locator(":scope > li")).toHaveCount(6);
  const services = navItems("th")[1];
  const trigger = desktop.getByRole("button", { name: services.label });
  await trigger.click();
  await expect(trigger).toHaveAttribute("aria-expanded", "true");
  for (const child of services.children ?? []) await expect(desktop.getByRole("link", { name: child.label }).first()).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
  await expect(page.getByTestId("tabbar")).toBeHidden();
  await expect(page.getByTestId("chat-fab")).toBeHidden();
});

test("on a phone the bottom bar, chat buttons and menu sheet are within thumb reach", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const bar = page.getByTestId("tabbar");
  await expect(bar).toBeInViewport({ ratio: 1 });
  await expect(bar.locator("a, button")).toHaveCount(5);

  const fab = page.getByTestId("chat-fab");
  for (const url of [LINE_URL, MESSENGER_URL]) {
    const button = fab.locator(`a[href="${url}"]`);
    await expect(button).toBeInViewport({ ratio: 1 });
    const box = (await button.boundingBox())!;
    expect(Math.min(box.width, box.height)).toBeGreaterThanOrEqual(44);
    expect(box.y).toBeGreaterThan(844 / 2);
    expect(box.y + box.height).toBeLessThan((await bar.boundingBox())!.y);
  }

  await bar.getByRole("button", { name: dictionaries.th.nav.menu, exact: true }).click();
  const sheet = page.getByRole("dialog");
  await expect(sheet).toBeVisible();
  for (const item of navItems("th")) {
    for (const link of item.children ?? [item]) await expect(sheet.getByRole("link", { name: link.label, exact: false }).first()).toBeVisible();
  }
  await page.keyboard.press("Escape");
  await expect(sheet).toBeHidden();

  await bar.getByRole("button", { name: dictionaries.th.nav.menu, exact: true }).click();
  await sheet.getByRole("link", { name: "ขั้นตอนการทำงาน" }).click();
  await expect(sheet).toBeHidden();
  await expect(page.locator("#process h2")).toBeInViewport();
});

test("reading down tucks Messenger away and keeps LINE, scrolling up brings both back", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const fab = page.getByTestId("chat-fab");
  const line = fab.locator(`a[href="${LINE_URL}"]`);
  const messenger = fab.locator(`a[href="${MESSENGER_URL}"]`);
  await expect(messenger).toBeVisible();
  // the page only reacts to scrolling once it has hydrated, so scroll again until it does
  await expect(async () => {
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    await page.waitForTimeout(50);
    await page.evaluate(() => window.scrollTo({ top: 1400, behavior: "instant" }));
    await expect(messenger).toBeHidden({ timeout: 800 });
  }).toPass();
  await expect(line).toBeVisible();
  await page.evaluate(() => window.scrollTo({ top: 1100, behavior: "instant" }));
  await expect(messenger).toBeVisible();
});

test("the chat buttons step aside where the page has its own contact links", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.locator("footer").evaluate((el) => el.scrollIntoView({ block: "end", behavior: "instant" }));
  await expect(page.getByTestId("chat-fab")).toBeHidden();
  const last = await page.locator("footer").evaluate((el) => el.getBoundingClientRect().bottom);
  expect(last).toBeLessThanOrEqual((await page.getByTestId("tabbar").boundingBox())!.y + 1);
});

test("the contact page, which is all contact buttons, has no floating ones on top", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/contact");
  await expect(page.getByTestId("tabbar")).toBeVisible();
  await expect(page.getByTestId("chat-fab")).toHaveCount(0);
});

test("on a phone departments and price packages are picked from tabs", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const flow = page.locator("#order-flow");
  await flow.scrollIntoViewIfNeeded();
  await flow.getByRole("button", { name: "ผลิต", exact: true }).click();
  await expect(flow.locator('[data-flow-step="3"]')).toBeInViewport({ ratio: 0.6 });
  await expect(flow.getByRole("button", { name: "ผลิต", exact: true })).toHaveAttribute("aria-pressed", "true");

  const pricing = page.locator("#pricing");
  await expect(pricing.locator("article:visible")).toHaveCount(1);
  await pricing.getByRole("button", { name: dictionaries.th.pricing.packages.website.title, exact: true }).click();
  await expect(pricing.locator("article:visible")).toHaveCount(1);
  await expect(pricing.locator("article:visible")).toContainText(dictionaries.th.pricing.packages.website.range);
});

test("the navbar name rests, lets one wave pass from left to right, then rests again", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const letters = page.locator("header [data-wave]");
  await expect(letters).toHaveCount(15);
  // hold the animation at a given moment and list the letters that have left the baseline
  const movedAt = (ms: number) =>
    letters.evaluateAll((els, time) => {
      for (const animation of els.flatMap((el) => el.getAnimations())) {
        animation.pause();
        animation.currentTime = time;
      }
      return els.flatMap((el, i) => (Math.abs(new DOMMatrix(getComputedStyle(el).transform).f) > 0.5 ? [i] : []));
    }, ms);

  expect(await movedAt(0)).toEqual([]);
  expect(await movedAt(1000)).toEqual([]);
  const early = await movedAt(1500);
  const late = await movedAt(2200);
  for (const moved of [early, late]) {
    expect(moved.length).toBeGreaterThan(1);
    expect(moved.length).toBeLessThan(15);
  }
  expect(Math.min(...late)).toBeGreaterThan(Math.min(...early));
  expect(Math.max(...late)).toBeGreaterThan(Math.max(...early));
  for (const rest of [3200, 4500, 6000]) expect(await movedAt(rest)).toEqual([]);
});

test("the navbar name never moves with reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator("header").first().getByRole("link", { name: "LIMIT CODE STUDIO" })).toBeVisible();
  expect(await page.locator("header [data-wave]").evaluateAll((els) => els.flatMap((el) => el.getAnimations()).length)).toBe(0);
});

for (const locale of ["en", "zh"] as const) {
  test(`language switch to ${locale} translates news and persists after reload`, async ({ page }) => {
    await page.goto("/");
    const header = page.locator("header").first();
    await header.locator('button[aria-haspopup="listbox"]').click();
    await header.getByRole("option").filter({ hasText: locale === "en" ? "ENGLISH" : "中文" }).getByRole("button").click();
    await expect(page.locator("#news-heading")).toHaveText(dictionaries[locale].press.title);
    await expect(page.locator("html")).toHaveAttribute("lang", locale === "zh" ? "zh-CN" : "en");
    await page.reload();
    await expect(page.locator("#news-heading")).toHaveText(dictionaries[locale].press.title);
  });
}

test("LINE buttons keep the correct destination without sending a message", async ({ page }) => {
  await page.goto("/");
  const buttons = page.locator('a[data-track-event="line_click"]');
  expect(await buttons.count()).toBeGreaterThan(0);
  for (const button of await buttons.all()) {
    await expect(button).toHaveAttribute("href", LINE_URL);
    await expect(button).toHaveAttribute("rel", /noopener/);
  }
});

test("AI tools list shows one flagship model per vendor", async ({ page }) => {
  await page.goto("/");
  const models = page.locator('[data-tech-group="AI"] li');
  await expect(models).toHaveText(["GPT-6.3 Astra", "Fable 5.2", "Gemini Carbon", "DeepSeek V4 Pro", "Grok 4.7"]);
  await models.last().scrollIntoViewIfNeeded();
  await expect(models.last()).toBeVisible();
});

test("visitor counter shows a formatted mocked number only on the homepage", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("footer").getByRole("status")).toContainText(": 1,234");
  await page.goto("/contact");
  await expect(page.locator("footer").getByRole("status")).toHaveCount(0);
});

test("visitor counter shows a dash instead of a fabricated count on failure", async ({ page }) => {
  await page.route("**/api/visitors", (route) => route.fulfill({ status: 503, json: { visitors: null } }));
  await page.goto("/");
  await expect(page.locator("footer").getByRole("status")).toContainText(": —");
});

test("company profile print button invokes print and hides its toolbar in print layout", async ({ page }) => {
  await page.addInitScript(() => {
    window.print = () => { document.documentElement.dataset.printCalled = "true"; };
  });
  await page.goto("/company-profile");
  await page.getByRole("button", { name: /บันทึก.*PDF/ }).click();
  await expect(page.locator("html")).toHaveAttribute("data-print-called", "true");
  await page.emulateMedia({ media: "print" });
  await expect(page.locator(".cp-toolbar")).toBeHidden();
  await expect(page.locator(".cp-sheet").first()).toBeVisible();
});

test("ERP quick-create opens from the query and cancels without creating a customer", async ({ page }) => {
  await page.goto("/demo/erp/crm/customers?new=1&source=test");
  await expect(page.getByRole("heading", { name: "สร้างลูกค้าใหม่ (B2B)" })).toBeVisible();
  await page.getByRole("button", { name: "ยกเลิก", exact: true }).click();
  await expect(page.getByRole("heading", { name: "สร้างลูกค้าใหม่ (B2B)" })).toBeHidden();
  await expect(page).toHaveURL(/customers\?source=test$/);
});

test("ERP search starts fresh each time it is opened", async ({ page }) => {
  await page.goto("/demo/erp/finance/ar");
  const search = page.getByPlaceholder("พิมพ์เพื่อค้นหา ลูกค้า / SKU / เอกสาร... ");
  await page.keyboard.press("ControlOrMeta+k");
  await search.fill("test query");
  await search.press("Escape");
  await expect(search).toBeHidden();
  await page.keyboard.press("ControlOrMeta+k");
  await expect(search).toHaveValue("");
});

test("without a Meta Pixel id the site shows no consent banner and sends nothing to Meta", async ({ page }) => {
  const meta: string[] = [];
  await page.route("**/*facebook*/**", (route) => { meta.push(route.request().url()); return route.abort(); });
  await page.goto("/");
  await page.waitForTimeout(500);
  await expect(page.getByTestId("consent-banner")).toHaveCount(0);
  expect(meta).toEqual([]);
});

/** Opens the homepage and waits until the 3D ring has painted itself, so its pointer handlers are attached. */
async function openRing(page: Page) {
  await page.route("**/demo_erp_ai/**", (route) => route.fulfill({ contentType: "text/html", body: "<title>demo</title>" }));
  await page.goto("/");
  await expect(page.locator(".erp-ring")).toHaveAttribute("style", /--ring-angle/);
  const front = page.locator(".erp-screen[data-front]");
  await front.scrollIntoViewIfNeeded();
  return { front, href: (await front.getAttribute("href"))! };
}

test("clicking the front screen of the 3D ring opens it", async ({ page }) => {
  const { front, href } = await openRing(page);
  await front.click();
  await expect(page).toHaveURL(new RegExp(`${href}$`));
});

test("every screen of the 3D ring takes the click once it is in front", async ({ page }) => {
  const { front } = await openRing(page);
  const screens = await page.locator(".erp-screen").count();
  for (let turn = 0; turn < screens; turn++) {
    const href = (await front.getAttribute("href"))!;
    await front.click({ trial: true, timeout: 3000 });
    await page.getByRole("button", { name: "งานถัดไป" }).click();
    await expect(front).not.toHaveAttribute("href", href);
  }
});

test("dragging the 3D ring turns it without opening a screen", async ({ page, context }) => {
  const { front, href } = await openRing(page);
  const box = (await front.boundingBox())!;
  const y = box.y + box.height / 2;
  await page.mouse.move(box.x + box.width / 2, y);
  await page.mouse.down();
  await page.mouse.move(box.x, y, { steps: 8 });
  await page.mouse.up();
  await expect(front).not.toHaveAttribute("href", href);
  expect(new URL(page.url()).pathname).toBe("/");
  expect(context.pages()).toHaveLength(1);
});

test("a short drag that ends on the same screen of the 3D ring does not open it", async ({ page, context }) => {
  const { front } = await openRing(page);
  const box = (await front.boundingBox())!;
  const x = box.x + box.width / 2;
  const y = box.y + box.height / 2;
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x - 20, y, { steps: 4 });
  await page.mouse.up();
  await page.waitForTimeout(500);
  expect(new URL(page.url()).pathname).toBe("/");
  expect(context.pages()).toHaveLength(1);
});

test("the 3D ring stops following the pointer once the button is released outside it", async ({ page }) => {
  const { front, href } = await openRing(page);
  const stage = (await page.locator(".erp-ring-stage").boundingBox())!;
  const x = stage.x + stage.width / 2;
  await page.mouse.move(x, stage.y + 2);
  await page.mouse.down();
  await page.mouse.move(x, stage.y - 4);
  await page.mouse.up();
  await page.mouse.move(x, stage.y + stage.height / 2);
  await page.mouse.move(x - stage.width / 3, stage.y + stage.height / 2, { steps: 8 });
  await expect(front).toHaveAttribute("href", href);
});

/** Opacity with every ancestor applied: Playwright counts an opacity-0 element as visible. */
function paintedOpacity(locator: Locator) {
  return locator.evaluate((element) => {
    let opacity = 1;
    for (let node: Element | null = element; node; node = node.parentElement) opacity *= Number(getComputedStyle(node).opacity);
    return opacity;
  });
}

for (const reducedMotion of ["reduce", "no-preference"] as const) {
  test(`AI flow diagram paints every label with prefers-reduced-motion: ${reducedMotion}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion });
    await page.goto("/");
    const diagram = page.locator("#erp-ai figure");
    await diagram.scrollIntoViewIfNeeded();
    for (const label of [...factoryErpAiCopy.th.aiSources, "AI", ...AI_MODELS.map((model) => model.name)]) {
      await expect.poll(() => paintedOpacity(diagram.getByText(label, { exact: true })), { message: label }).toBe(1);
    }
  });

  test(`contact page paints every channel with prefers-reduced-motion: ${reducedMotion}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion });
    await page.goto("/contact");
    for (const text of [CONTACT.phoneDisplay, CONTACT.email, CONTACT.salesEmail, "Facebook Page", "Messenger"]) {
      await expect.poll(() => paintedOpacity(page.locator("main").getByText(text, { exact: true })), { message: text }).toBe(1);
    }
  });
}

test("the hero shows the real ERP screens", async ({ page }) => {
  await page.goto("/");
  // phones get their own pair of phone screens instead of the monitor scene
  const stage = page.locator("[data-hero-stage]:visible, [data-hero-phones]:visible");
  await expect(stage).toHaveCount(1);
  await expect(stage.locator("img").first()).toBeVisible();
  await expect
    .poll(() => stage.locator("img").evaluateAll((imgs) => imgs.every((img) => (img as HTMLImageElement).naturalWidth > 0)))
    .toBe(true);
});

test("the order walk-through swaps the screen as each department scrolls past", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/");
  const flow = page.locator("#order-flow");
  const steps = flow.locator("[data-flow-step]");
  await expect(steps).toHaveCount(6);
  for (const index of [0, 3, 5, 1]) {
    await steps.nth(index).evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
    await expect(flow.locator("[data-flow-screen][data-active]")).toHaveAttribute("data-flow-screen", String(index));
    await expect(flow.locator("[data-flow-stage]")).toBeInViewport({ ratio: 0.9 });
  }
});

test("on a phone every step of the order walk-through carries its own screen", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const flow = page.locator("#order-flow");
  await expect(flow.locator("[data-flow-stage]")).toBeHidden();
  await expect(flow.locator("[data-flow-step] img:visible")).toHaveCount(6);
  for (const shot of await flow.locator("[data-flow-step] img:visible").all()) await expect(shot).toBeVisible();
});

test("the tech strip scrolls by itself", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const strip = page.locator("[data-tech-strip]");
  await strip.scrollIntoViewIfNeeded();
  await page.mouse.move(0, 0);
  const start = await strip.evaluate((el) => el.scrollLeft);
  await expect.poll(() => strip.evaluate((el) => el.scrollLeft)).toBeGreaterThan(start + 40);
});

test("the tech strip can be dragged, and stays still on its own with reduced motion", async ({ page }) => {
  await page.goto("/");
  const strip = page.locator("[data-tech-strip]");
  await strip.scrollIntoViewIfNeeded();
  const start = await strip.evaluate((el) => el.scrollLeft);
  await page.waitForTimeout(600);
  expect(await strip.evaluate((el) => el.scrollLeft)).toBe(start);

  const box = (await strip.boundingBox())!;
  const y = box.y + box.height / 2;
  await page.mouse.move(box.x + box.width * 0.8, y);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width * 0.3, y, { steps: 8 });
  await page.mouse.up();
  expect(await strip.evaluate((el) => el.scrollLeft)).toBeGreaterThan(start + 100);
});

for (const width of [390, 900, 1440]) {
  test(`the walk-through shows each ERP screen whole, not zoomed in, at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    const steps = page.locator("#order-flow [data-flow-step]");
    for (let i = 0; i < 6; i++) {
      await steps.nth(i).evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
      const shot = width < 1024 ? steps.nth(i).locator("img:visible") : page.locator("#order-flow [data-flow-screen][data-active] img");
      await expect(shot).toHaveCount(1);
      await expect
        .poll(() =>
          shot.evaluate((img) => {
            const inner = img.getBoundingClientRect();
            const frame = img.parentElement!.getBoundingClientRect();
            return Math.max(frame.left - inner.left, inner.right - frame.right, frame.top - inner.top, inner.bottom - frame.bottom);
          }),
        )
        .toBeLessThanOrEqual(1);
    }
  });
}
