import { readFile } from "node:fs/promises";
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("directories search, filters, favorites and reload persistence", async ({
  page,
}) => {
  await page.goto("/learning-hub");
  await expect(
    page.getByRole("heading", { name: "Follow your curiosity." }),
  ).toBeVisible();
  await page
    .getByPlaceholder("Find your next good thing…")
    .fill("freeCodeCamp");
  await expect(page.locator(".resource-item")).toHaveCount(1);
  await page
    .getByRole("button", { name: "Save resource: freeCodeCamp", exact: true })
    .click();
  await page.reload();
  await page.getByRole("button", { name: /^Saved \d+$/ }).click();
  await expect(page.locator(".resource-item")).toHaveCount(1);
  await expect(page.locator(".resource-item h2")).toHaveText("freeCodeCamp");
  await page
    .getByRole("button", { name: "Remove saved resource: freeCodeCamp" })
    .click();
  await expect(
    page.getByText("Save a resource with the bookmark to find it here."),
  ).toBeVisible();
});
test("tasks support edit, ordering, completion, assignment and deletion", async ({
  page,
}) => {
  await page.goto("/focus-room");
  const title = page.getByRole("textbox", {
    name: "What would you like to work on?",
  });
  await title.fill("Read one chapter");
  await page
    .getByRole("button", { name: "Add an intention", exact: true })
    .click();
  await title.fill("Practice English");
  await page
    .getByRole("button", { name: "Add an intention", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Move up: Practice English", exact: true })
    .click();
  await expect(page.locator(".task-title").first()).toHaveText(
    "Practice English",
  );
  await page
    .getByRole("button", { name: "Edit: Practice English", exact: true })
    .click();
  await page
    .getByRole("textbox", { name: "Edit task title" })
    .fill("Practice speaking");
  await page.getByRole("button", { name: "Save task", exact: true }).click();
  await page
    .getByRole("button", { name: "Focus on: Practice speaking", exact: true })
    .click();
  await expect(page.locator(".active-intention")).toContainText(
    "Practice speaking",
  );
  await page.reload();
  await expect(page.locator(".task-title").first()).toHaveText(
    "Practice speaking",
  );
  await page
    .getByRole("button", {
      name: "Complete task: Practice speaking",
      exact: true,
    })
    .click();
  await expect(page.locator(".task-title")).toHaveCount(1);
  await page.getByRole("button", { name: "Completed", exact: false }).click();
  await expect(page.locator(".task-title")).toHaveText(["Practice speaking"]);
  await page
    .getByRole("button", { name: "Delete: Practice speaking", exact: true })
    .click();
  await expect(page.locator(".task-title")).toHaveCount(0);
});
test("timer remains timestamp accurate across reload, supports settings, pause, modes and no autoplay", async ({
  page,
}) => {
  await page.goto("/focus-room");
  await expect(page.locator("audio")).toHaveJSProperty("paused", true);
  await page
    .getByRole("button", { name: "Timer settings", exact: true })
    .click();
  await page.getByLabel("Focus", { exact: true }).fill("1");
  await page.getByRole("button", { name: "Apply settings" }).click();
  await expect(page.getByRole("timer")).toContainText("01:00");
  await page.getByRole("button", { name: "Start focusing" }).click();
  await page.waitForTimeout(1200);
  await page.reload();
  await expect(
    page.getByRole("button", { name: "Pause", exact: true }),
  ).toBeVisible();
  const text = await page.getByRole("timer").textContent();
  expect(text).not.toBe("01:00");
  await page.getByRole("button", { name: "Pause", exact: true }).click();
  const paused = await page.getByRole("timer").textContent();
  await page.waitForTimeout(1100);
  await expect(page.getByRole("timer")).toHaveText(paused!);
  await page.getByRole("button", { name: "Short break", exact: true }).click();
  await expect(page.getByRole("timer")).toContainText("05:00");
  await page.getByRole("button", { name: "Zen mode", exact: true }).click();
  await expect(page.locator(".zen-workspace")).toBeVisible();
  await page
    .getByRole("button", { name: "Exit Zen mode", exact: true })
    .click();
  await expect(page.locator(".zen-workspace")).toHaveCount(0);
});
test("inactive-tab completion is recorded once, advances to a break and restores from localStorage", async ({
  page,
}) => {
  await page.goto("/focus-room");
  await page.getByRole("button", { name: "Start focusing" }).click();
  await page.evaluate(() => {
    const state = JSON.parse(localStorage.getItem("reconnect-local-v1")!);
    state.state.timer = {
      id: "completed-test-session",
      mode: "focus",
      total: 1500,
      remaining: 1500,
      endAt: Date.now() - 5000,
      running: true,
    };
    localStorage.setItem("reconnect-local-v1", JSON.stringify(state));
  });
  await page.reload();
  await expect(
    page.getByText("A little progress, made.", { exact: true }),
  ).toBeVisible();
  await expect(page.getByRole("timer")).toContainText("05:00");
  await expect(
    page.locator(".stats-numbers").getByText("25", { exact: true }).first(),
  ).toBeVisible();
  await page.reload();
  const sessions = await page.evaluate(
    () =>
      JSON.parse(localStorage.getItem("reconnect-local-v1")!).state.sessions,
  );
  expect(sessions).toHaveLength(1);
});
test("switching modes after a delayed clock tick keeps the completed focus session", async ({
  page,
}) => {
  const start = new Date("2026-12-03T10:00:00Z");
  await page.clock.install({ time: start });
  await page.goto("/focus-room");
  await expect(
    page.getByRole("button", { name: "Start focusing" }),
  ).toBeVisible();
  await page.clock.pauseAt(new Date(start.getTime() + 30_000));
  await page
    .getByRole("button", { name: "Start focusing" })
    .dispatchEvent("click");
  const endAt: number = await page.evaluate(
    () =>
      JSON.parse(localStorage.getItem("reconnect-local-v1")!).state.timer.endAt,
  );
  // Jump wall time without running the interval that usually settles the timer.
  await page.clock.setSystemTime(endAt);
  await page
    .getByRole("button", { name: "Long break", exact: true })
    .dispatchEvent("click");
  const saved = await page.evaluate(() => {
    const { sessions, timer } = JSON.parse(
      localStorage.getItem("reconnect-local-v1")!,
    ).state;
    return { sessions, timer };
  });
  expect(saved.sessions).toMatchObject([{ endedAt: endAt, minutes: 25 }]);
  expect(saved.timer).toMatchObject({ mode: "long", running: false });
});
test("challenge completes, celebrates, persists and restarts", async ({
  page,
}) => {
  await page.goto("/challenge");
  for (let i = 0; i < 7; i++)
    await page
      .getByRole("button", { name: "Mark as complete", exact: true })
      .first()
      .click();
  await expect(
    page.getByRole("heading", { name: "Look at the space you made." }),
  ).toBeVisible();
  await page.reload();
  await expect(
    page.getByRole("button", { name: "I made time", exact: true }),
  ).toHaveCount(7);
  await page
    .getByRole("button", { name: "Begin again, whenever you like" })
    .click();
  await page.getByRole("button", { name: "Yes, begin again" }).click();
  await expect(
    page.getByRole("button", { name: "Mark as complete", exact: true }),
  ).toHaveCount(7);
});
test("calculator caps reclaimed time and updates arithmetic", async ({
  page,
}) => {
  await page.goto("/digital-balance");
  await page
    .getByRole("spinbutton", { name: "Daily phone usage in hours" })
    .fill("4");
  await expect(page.locator(".balance-main-result strong")).toHaveText("60.8");
  await expect(page.locator(".reclaim-result strong")).toHaveText("365 hours");
  await page.getByRole("button", { name: "90 min / day", exact: true }).click();
  await expect(page.locator(".reclaim-result strong")).toHaveText(
    "547.5 hours",
  );
  await page
    .getByRole("spinbutton", { name: "Daily phone usage in hours" })
    .fill("0");
  await expect(page.locator(".reclaim-result strong")).toHaveText("0 hours");
});
test("Digital Balance links official phone guides in English and Arabic", async ({
  page,
}) => {
  await page.goto("/digital-balance");
  const guide = page.getByRole("region", { name: "Find your screen time" });
  await expect(guide.getByRole("link", { name: /Apple/ })).toHaveAttribute(
    "href",
    "https://support.apple.com/guide/iphone/set-up-screen-time-for-yourself-iphbfa595995/ios",
  );
  await expect(guide.getByRole("link", { name: /Google/ })).toHaveAttribute(
    "href",
    "https://support.google.com/android/answer/9346420",
  );
  await page.getByRole("button", { name: "التبديل إلى العربية" }).click();
  await page.setViewportSize({ width: 320, height: 780 });
  const localized = page.getByRole("region", {
    name: "اعرف مدة استخدام هاتفك",
  });
  await expect(
    localized.getByRole("link", {
      name: /دليل الرفاهية الرقمية.*علامة تبويب جديدة/,
    }),
  ).toBeVisible();
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  expect(
    await localized.evaluate((node) => node.scrollWidth <= node.clientWidth),
  ).toBe(true);
});
test("About downloads local progress on demand without exporting preferences", async ({
  page,
}) => {
  await page.goto("/focus-room");
  await page
    .getByRole("textbox", { name: "What would you like to work on?" })
    .fill("Read one chapter");
  await page
    .getByRole("button", { name: "Add an intention", exact: true })
    .click();
  await page.goto("/about");
  const exportSection = page.getByRole("region", {
    name: "Keep a copy of your progress",
  });
  const [download] = await Promise.all([
    page.waitForEvent("download"),
    exportSection.getByRole("button", { name: "Download my progress" }).click(),
  ]);
  expect(download.url()).toMatch(/^blob:/);
  expect(download.suggestedFilename()).toMatch(
    /^reconnect-progress-\d{4}-\d{2}-\d{2}\.json$/,
  );
  const data = JSON.parse(await readFile(await download.path(), "utf8"));
  expect(data).toMatchObject({
    format: "reconnect-progress",
    version: 1,
    tasks: [{ title: "Read one chapter" }],
    sessions: [],
    savedResources: [],
    completedChallengeDays: [],
  });
  expect(data).not.toHaveProperty("timer");
  expect(data).not.toHaveProperty("language");
  expect(data).not.toHaveProperty("phoneHours");
  await page.getByRole("button", { name: "التبديل إلى العربية" }).click();
  await page.setViewportSize({ width: 320, height: 780 });
  const localized = page.getByRole("region", { name: "احتفظ بنسخة من تقدّمك" });
  await expect(
    localized.getByRole("button", { name: "نزّل تقدّمي" }),
  ).toBeVisible();
  expect(
    await localized.evaluate((node) => node.scrollWidth <= node.clientWidth),
  ).toBe(true);
  await page.evaluate(() => {
    URL.createObjectURL = () => {
      throw new Error("Download unavailable");
    };
  });
  await localized.getByRole("button", { name: "نزّل تقدّمي" }).click();
  await expect(localized.getByRole("status")).toContainText("تعذّر إنشاء الملف");
});
test("corrupt local data recovers, Arabic persists and mobile navigation works", async ({
  page,
}) => {
  await page.goto("/");
  await page.evaluate(() =>
    localStorage.setItem("reconnect-local-v1", "{broken"),
  );
  await page.reload();
  await expect(
    page.getByRole("heading", { name: "Less Scrolling. More Living." }),
  ).toBeVisible();
  await page.getByRole("button", { name: "التبديل إلى العربية" }).click();
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  await expect(
    page.getByRole("heading", { name: "تصفح أقل. حياة أكثر." }),
  ).toBeVisible();
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("lang", "ar");
  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole("button", { name: "فتح القائمة" }).click();
  await page
    .locator(".main-nav")
    .getByRole("link", { name: "غرفة التركيز" })
    .click();
  await expect(
    page.getByRole("heading", { name: "مساحة صغيرة للتركيز." }),
  ).toBeVisible();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
});
test("routes, responsive layout, local assets and accessibility", async ({
  page,
}) => {
  test.setTimeout(120_000);
  await page.emulateMedia({ reducedMotion: "reduce" });
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  const failures: string[] = [];
  page.on("response", (r) => {
    if (r.status() >= 400 && r.url().startsWith("http://127.0.0.1"))
      failures.push(`${r.status()} ${r.url()}`);
  });
  for (const route of [
    "/",
    "/study-together",
    "/language-hub",
    "/learning-hub",
    "/focus-room",
    "/digital-balance",
    "/challenge",
    "/offline-life",
    "/about",
  ]) {
    await page.goto(route);
    await expect(page.locator("h1")).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa"])
      .analyze();
    expect
      .soft(
        results.violations.map(
          (v) =>
            `${v.id}: ${v.nodes.map((n) => `${n.target}: ${n.failureSummary}`).join("; ")}`,
        ),
        route,
      )
      .toEqual([]);
    for (const width of [1440, 768, 390, 320]) {
      await page.setViewportSize({ width, height: 900 });
      await page.evaluate(
        () =>
          new Promise((resolve) =>
            requestAnimationFrame(() => requestAnimationFrame(resolve)),
          ),
      );
      expect
        .soft(
          await page.evaluate(() =>
            document.documentElement.scrollWidth <= innerWidth
              ? []
              : Array.from(document.querySelectorAll("body *"))
                  .filter(
                    (e) =>
                      e instanceof HTMLElement &&
                      e.getBoundingClientRect().right > innerWidth + 1,
                  )
                  .slice(0, 12)
                  .map(
                    (e) =>
                      `${e.tagName}.${e.className}: ${e.getBoundingClientRect().right}`,
                  ),
          ),
          `${route}@${width}`,
        )
        .toEqual([]);
    }
  }
  expect(errors).toEqual([]);
  expect(failures).toEqual([]);
});
test("native drag ordering and ambient playback work without autoplay", async ({
  page,
}) => {
  await page.goto("/focus-room");
  const input = page.getByRole("textbox", {
    name: "What would you like to work on?",
  });
  for (const title of ["Read", "Write"]) {
    await input.fill(title);
    await page
      .getByRole("button", { name: "Add an intention", exact: true })
      .click();
  }
  await page
    .locator(".task-row")
    .first()
    .dragTo(page.locator(".task-row").last());
  await expect(page.locator(".task-title")).toHaveText(["Write", "Read"]);
  await page.getByRole("button", { name: "Rainy window", exact: true }).click();
  await expect(page.locator("audio")).toHaveJSProperty("paused", true);
  await page
    .getByRole("button", { name: "Play ambient audio", exact: true })
    .click();
  await expect(page.locator("audio")).toHaveJSProperty("paused", false);
  await page
    .getByRole("button", { name: "Pause ambient audio", exact: true })
    .click();
  await expect(page.locator("audio")).toHaveJSProperty("paused", true);
  await page.reload();
  await expect(
    page.getByRole("button", { name: "Rainy window", exact: true }),
  ).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("audio")).toHaveJSProperty("paused", true);
});

test("Arabic routes fit a phone and retain accessible controls", async ({
  page,
}) => {
  test.setTimeout(120_000);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "التبديل إلى العربية" }).click();
  for (const route of [
    "/",
    "/study-together",
    "/language-hub",
    "/learning-hub",
    "/focus-room",
    "/digital-balance",
    "/challenge",
    "/offline-life",
    "/about",
  ]) {
    await page.goto(route);
    await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
    await expect(page.locator("h1")).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    expect
      .soft(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        route,
      )
      .toBe(true);
    const result = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa"])
      .analyze();
    expect
      .soft(
        result.violations.map(
          (v) => `${v.id}: ${v.nodes.map((n) => n.target).join(", ")}`,
        ),
        route,
      )
      .toEqual([]);
  }
});

test("Zen fallback moves, contains and restores keyboard focus", async ({
  page,
}) => {
  await page.addInitScript(() =>
    Object.defineProperty(HTMLElement.prototype, "requestFullscreen", {
      value: undefined,
      configurable: true,
    }),
  );
  await page.goto("/focus-room");
  const trigger = page.getByRole("button", { name: "Zen mode", exact: true });
  await trigger.click();
  const exit = page.getByRole("button", { name: "Exit Zen mode", exact: true });
  await expect(exit).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(
    page.getByRole("button", { name: "Session completion sound", exact: true }),
  ).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(exit).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("button", { name: "Reset", exact: true }),
  ).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(trigger).toBeFocused();
});

test("capture desktop and mobile evidence", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  await page
    .locator('img[loading="lazy"]')
    .evaluateAll((images) =>
      images.forEach(
        (image) => ((image as HTMLImageElement).loading = "eager"),
      ),
    );
  await page.evaluate(() =>
    Promise.all(
      [...document.images].map((image) => image.decode().catch(() => {})),
    ),
  );
  await page.locator(".site-footer").scrollIntoViewIfNeeded();
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.screenshot({
    path: ".impeccable/review/desktop.png",
    fullPage: true,
  });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.evaluate(
    () =>
      new Promise((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(resolve)),
      ),
  );
  await page.screenshot({
    path: ".impeccable/review/mobile.png",
    fullPage: true,
  });
  await page.goto("/focus-room");
  await expect(page.getByRole("timer")).toBeVisible();
  await page.evaluate(() => document.fonts.ready);
  await expect(page.locator(".chart-area")).toBeVisible();
  await page.screenshot({
    path: ".impeccable/review/focus-mobile.png",
    fullPage: true,
  });
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.evaluate(
    () =>
      new Promise((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(resolve)),
      ),
  );
  await page.screenshot({
    path: ".impeccable/review/focus-desktop.png",
    fullPage: true,
  });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole("button", { name: "التبديل إلى العربية" }).click();
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({
    path: ".impeccable/review/focus-arabic.png",
    fullPage: true,
  });
  await page.goto("/");
  await expect(page.locator(".hero-copy h1")).toBeVisible();
  await page.evaluate(() => document.fonts.ready);
  await page
    .locator('img[loading="lazy"]')
    .evaluateAll((images) =>
      images.forEach(
        (image) => ((image as HTMLImageElement).loading = "eager"),
      ),
    );
  await page.evaluate(() =>
    Promise.all(
      [...document.images].map((image) => image.decode().catch(() => {})),
    ),
  );
  await page.screenshot({
    path: ".impeccable/review/home-arabic.png",
    fullPage: true,
  });
});
