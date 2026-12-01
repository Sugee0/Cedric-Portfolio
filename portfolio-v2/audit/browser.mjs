import { createRequire } from "node:module";
import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import { join } from "node:path";
const require = createRequire(join(process.env.AUDIT_TOOLS, "package.json"));
const playwright = require("playwright");
const engine = process.argv[2] ?? "chromium";
assert.ok(["chromium", "firefox", "webkit"].includes(engine), "Unsupported browser engine");
const base = "http://127.0.0.1:3000";
function assertSecurityHeaders(response) {
  const headers = response.headers();
  for (const [name, expected] of Object.entries({
    "x-content-type-options": "nosniff",
    "x-frame-options": "DENY",
    "referrer-policy": "strict-origin-when-cross-origin",
    "permissions-policy": "camera=(), microphone=(), geolocation=()",
    "content-security-policy": "frame-ancestors 'none'; base-uri 'self'; object-src 'none'; form-action 'self'"
  })) assert.equal(headers[name], expected);
  assert.equal(headers["x-powered-by"], undefined);
  assert.ok(headers["content-security-policy-report-only"]?.includes("default-src 'self'"));
}
// Read the overlay itself, so the drawing check works over any page background.
async function waitForInk(page, x, y, size, visible) {
  await page.waitForFunction(({ x, y, size, visible }) => {
    const canvas = document.querySelector(".ink-canvas");
    if (!canvas || !canvas.clientWidth) return false;
    const ratio = canvas.width / canvas.clientWidth;
    const data = canvas.getContext("2d").getImageData(
      Math.floor(x * ratio), Math.floor(y * ratio),
      Math.ceil(size * ratio), Math.ceil(size * ratio)
    ).data;
    return data.some((value, i) => i % 4 === 3 && value > 0) === visible;
  }, { x, y, size, visible });
}
const browser = await playwright[engine].launch();
await mkdir("audit-reports/" + engine, { recursive: true });
try {
  for (const width of [320, 375, 390, 640, 768, 1024, 1440]) {
    const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: "reduce" });
    const errors = [];
    const policyEvents = new Set();
    await page.exposeFunction("recordPolicyDirective", directive => { policyEvents.add(directive); });
    await page.addInitScript(() => document.addEventListener("securitypolicyviolation", event => { if (event.disposition === "report") void window.recordPolicyDirective(event.effectiveDirective); }));
    page.on("pageerror", error => errors.push(error.message));
    try {
      const response = await page.goto(base);
      assertSecurityHeaders(response);
      await page.locator("h1").waitFor();
      assert.equal(await page.locator(".hero-name").evaluate(el => getComputedStyle(el).animationName), "none");
      assert.equal(await page.locator(".hero-line").evaluate(el => getComputedStyle(el).animationName), "none");
      assert.equal(await page.locator(".bento-projects article").count(), 2);
      assert.equal(await page.locator(".tech-icon").count(), 4);
      assert.equal(await page.locator(".preview-window").count(), 2);
      const ink = page.getByRole("button", { name: /^Ink (on|off)$/ });
      assert.ok(await ink.isDisabled());
      assert.ok(await page.locator(".ink-canvas").isHidden());
      assert.equal(await page.locator(".surname").evaluate(el => getComputedStyle(el, "::after").animationName), "none");
      await page.waitForFunction(() => document.querySelector("progress.scroll-progress")?.hasAttribute("value"));
      assert.ok(await page.locator("progress.scroll-progress").evaluate(el => el.value < .01));
      assert.ok(await page.getByRole("heading", { name: "The full picture." }).count());
      await page.evaluate(() => document.fonts.ready);
      const portrait = await page.locator(".portrait-stage").boundingBox();
      assert.ok(portrait && portrait.width > 0);
      if (width < 640) assert.ok(portrait.width <= 176.5, "Mobile portrait must stay compact");
      const nav = page.getByRole("navigation", { name: "Main navigation" });
      const toggle = page.getByRole("button", { name: "Open navigation" });
      assert.equal(await toggle.isVisible(), width < 640);
      await page.keyboard.press("Tab");
      assert.equal(await page.evaluate(() => document.activeElement?.textContent), "Skip to content");
      await page.keyboard.press("Enter");
      assert.equal(await page.evaluate(() => document.activeElement?.id), "main");
      await page.goto(base);
      if (width < 640) {
        await toggle.focus();
        await page.keyboard.press("Enter");
        await nav.waitFor({ state: "visible" });
        assert.equal(await page.locator(".nav-toggle").getAttribute("aria-expanded"), "true");
        await page.keyboard.press("Tab");
        assert.equal(await page.evaluate(() => document.activeElement?.textContent), "Work");
        await page.keyboard.press("Escape");
        await nav.waitFor({ state: "hidden" });
        assert.equal(await page.locator(".nav-toggle").evaluate(el => el === document.activeElement), true);
        await toggle.click();
      }
      await nav.getByRole("link", { name: "Work", exact: true }).click();
      await page.waitForFunction(() => location.hash === "#work" && document.querySelector(".site-header")?.getAttribute("data-compact") === "true");
      assert.equal(await page.evaluate(() => document.activeElement?.id), "work");
      await page.waitForFunction(() => document.querySelector("progress.scroll-progress")?.value > 0);
      const header = await page.locator(".site-header").boundingBox();
      const heading = await page.locator("#work").boundingBox();
      assert.ok(header && heading && Math.abs(header.y) < 2 && heading.y >= header.height - 2, "sticky header must not cover work heading");
      await page.waitForFunction(() => document.querySelector('a[href="#work"][aria-current="location"]'));
      if (width < 640) {
        await nav.waitFor({ state: "hidden" });
        await toggle.click();
        // Click outside the dropdown without targeting an element it covers.
        await page.mouse.click(8, 850);
        await nav.waitFor({ state: "hidden" });
        await toggle.click();
      }
      await nav.getByRole("link", { name: "Résumé", exact: true }).click();
      await page.waitForFunction(() => location.hash === "#resume");
      assert.equal(await page.evaluate(() => document.activeElement?.id), "resume");
      if (width < 640) { await nav.waitFor({ state: "hidden" }); await toggle.click(); }
      await nav.getByRole("link", { name: "Contact", exact: true }).click();
      await page.waitForFunction(() => location.hash === "#contact" && document.querySelector('a[href="#contact"][aria-current="location"]'));
      assert.equal(await page.evaluate(() => document.activeElement?.id), "contact");
      const contact = page.getByRole("region", { name: "Contact", exact: true });
      assert.equal(await contact.getByRole("status").evaluate(el => getComputedStyle(el).color), "rgb(255, 255, 255)");
      const mailto = await contact.getByRole("link", { name: "Open email app" }).getAttribute("href");
      const gmail = new URL(await contact.getByRole("link", { name: /Open Gmail/ }).getAttribute("href"));
      assert.equal(gmail.origin, "https://mail.google.com");
      assert.equal(gmail.pathname, "/mail/");
      assert.equal(gmail.searchParams.get("view"), "cm");
      assert.equal(gmail.searchParams.get("to"), mailto.slice(7));
      assert.equal(await page.getByRole("link", { name: "Email me", exact: true }).getAttribute("href"), "#contact");
      // Stub the platform clipboard API to verify UI behavior across engines.
      await page.evaluate(() => {
        Object.defineProperty(navigator, "clipboard", { configurable: true, value: {
          writeText: async text => { window.__copiedEmail = text; }
        } });
      });
      await contact.getByRole("button", { name: "Copy email" }).click();
      await contact.getByRole("status").getByText("Email copied.", { exact: true }).waitFor();
      assert.equal(await page.evaluate(() => window.__copiedEmail), mailto.slice(7));
      await page.evaluate(() => {
        Object.defineProperty(navigator, "clipboard", { configurable: true, value: {
          writeText: async () => { throw new Error("Clipboard denied"); }
        } });
      });
      await contact.getByRole("button", { name: "Copy email" }).click();
      await contact.getByRole("status").getByText("Could not copy automatically.", { exact: false }).waitFor();
      const resumePath = "/Cedric_Dela_Cruz_Resume.pdf";
      const resume = await page.request.get(base + resumePath);
      assert.ok(resume.ok(), "Public resume PDF must exist");
      assert.match(resume.headers()["content-type"] ?? "", /^application\/pdf\b/i);
      assert.equal((await resume.body()).subarray(0, 5).toString(), "%PDF-");
      const resumeLinks = page.locator('a[download][href="' + resumePath + '"]');
      assert.equal(await resumeLinks.count(), 3);
      for (const link of await resumeLinks.all()) {
        assert.equal(await link.getAttribute("download"), "Cedric_Dela_Cruz_Resume.pdf");
        const [download] = await Promise.all([page.waitForEvent("download"), link.click()]);
        assert.equal(download.suggestedFilename(), "Cedric_Dela_Cruz_Resume.pdf");
        assert.equal(await download.failure(), null);
        await download.delete();
      }
      const academic = page.getByRole("region", { name: "Academic work.", exact: true });
      assert.equal(await academic.locator("details, summary").count(), 0, "Coursework must not be collapsed");
      const midterms = academic.getByRole("region", { name: "Midterms", exact: true });
      const finals = academic.getByRole("region", { name: "Finals", exact: true });
      assert.equal(await midterms.getByRole("link").count(), 3);
      assert.equal(await finals.getByRole("link").count(), 6);
      for (const link of await academic.getByRole("link").all()) {
        assert.ok(await link.isVisible(), "Coursework links must be visible without interaction");
        assert.ok((await link.getAttribute("href")).startsWith("https://github.com/Sugee0/Cedric-Portfolio/tree/main/"));
      }
      for (const summary of await page.getByText("Read case study", { exact: true }).all()) await summary.click();
      const dimensions = await page.evaluate(() => ({ actual: document.documentElement.scrollWidth, viewport: document.documentElement.clientWidth }));
      assert.ok(dimensions.actual <= dimensions.viewport + 1, JSON.stringify(dimensions));
      await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
      await page.waitForFunction(() => document.querySelector("progress.scroll-progress")?.value >= .99);
      const links = await page.locator("main a[href]").evaluateAll(nodes => nodes.map(n => n.getAttribute("href")));
      for (const href of links) {
        if (href.startsWith("#")) assert.ok(await page.locator(href).count(), href);
        else if (href.startsWith("/")) assert.ok((await page.request.get(base + href)).ok(), href);
        else if (href.startsWith("mailto:")) assert.match(href, /^mailto:[^\s@]+@[^\s@]+\.[^\s@]+$/);
        else assert.ok(["github.com", "mail.google.com"].includes(new URL(href).hostname), href);
      }
      assert.deepEqual(errors, []);
      await page.screenshot({ path: "audit-reports/" + engine + "/" + width + ".png", fullPage: true });
      // Verify the progressive motion layer independently of the reduced-motion scenario.
      await page.emulateMedia({ reducedMotion: "no-preference" });
      await page.goto(base);
      await page.waitForFunction(() => document.documentElement.dataset.ink === "on");
      assert.equal(await ink.getAttribute("aria-pressed"), "true");
      assert.equal(await ink.innerText(), "Ink on");
      assert.equal(await page.locator(".surname").evaluate(el => getComputedStyle(el, "::after").animationName), "ink-underline");
      const normalDimensions = await page.evaluate(() => ({ actual: document.documentElement.scrollWidth, viewport: document.documentElement.clientWidth }));
      assert.ok(normalDimensions.actual <= normalDimensions.viewport + 1, JSON.stringify(normalDimensions));

      // The page gutter is outside every interactive surface.
      await page.mouse.move(6, 147);
      await page.mouse.move(6, 174, { steps: 5 });
      await waitForInk(page, 0, 144, 40, true);
      // After the movement trail expires, the hover glow should still be visible.
      await page.waitForTimeout(750);
      await waitForInk(page, 0, 144, 40, true);
      await page.mouse.move(200, 174);
      await waitForInk(page, 0, 144, 40, false);
      await page.mouse.click(8, 220);
      await waitForInk(page, 0, 198, 45, true);
      await page.mouse.move(200, 220);
      await waitForInk(page, 0, 198, 45, false);

      if (width >= 1024 && await page.evaluate(() => matchMedia("(hover: hover)").matches)) {
        const hero = page.locator(".hero");
        await hero.hover({ position: { x: 90, y: 90 } });
        await page.waitForFunction(() => document.querySelector(".hero")?.dataset.studioActive === "true");
        assert.ok(await hero.evaluate(el => el.style.getPropertyValue("--eye-x").endsWith("px")));
        const card = page.locator(".project-card").first();
        await card.evaluate(el => el.scrollIntoView({ behavior: "instant", block: "center" }));
        await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
        await page.mouse.move(2, 2);
        await card.hover({ position: { x: 60, y: 60 } });
        await page.waitForFunction(() => document.querySelector(".project-card")?.dataset.studioActive === "true");
        assert.ok(await card.evaluate(el => el.style.getPropertyValue("--studio-rx").endsWith("deg")));
        await page.mouse.move(2, 2);
        await page.waitForFunction(() => !document.querySelector("[data-studio-active]"));
      }

      await ink.click();
      await page.locator(".ink-canvas").waitFor({ state: "hidden" });
      await page.reload();
      await page.waitForFunction(() => document.documentElement.dataset.ink === "off");
      assert.equal(await ink.getAttribute("aria-pressed"), "false");
      assert.equal(await ink.innerText(), "Ink off");
      await ink.focus();
      await page.keyboard.press("Space");
      await page.locator(".ink-canvas").waitFor({ state: "visible" });
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.locator(".ink-canvas").waitFor({ state: "hidden" });
      assert.ok(await ink.isDisabled());
      assert.equal(await page.locator(".surname").evaluate(el => getComputedStyle(el, "::after").animationName), "none");
      assert.deepEqual(errors, []);
      console.log("CSP REPORT-ONLY " + engine + " " + width + ": " + (Array.from(policyEvents).sort().join(", ") || "none observed"));
      console.log("PASS " + engine + " viewport " + width + ": layout, navigation, keyboard, anchors, assets, 3 PDF downloads, contact, normal and reduced motion");
    } catch (error) {
      console.error("FAIL", engine, "viewport", width, await page.evaluate(() => ({ hash: location.hash, scrollY, active: document.querySelector("nav [aria-current]")?.textContent, headerHeight: document.querySelector(".site-header")?.getBoundingClientRect().height, workTop: document.getElementById("work")?.getBoundingClientRect().top, contactTop: document.getElementById("contact")?.getBoundingClientRect().top })));
      await page.screenshot({ path: "audit-reports/" + engine + "/failure-" + width + ".png", fullPage: true });
      throw error;
    } finally { await page.close(); }
  }
  const touch = await browser.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true, reducedMotion: "no-preference" });
  try {
    await touch.goto(base);
    await touch.waitForFunction(() => document.documentElement.dataset.ink === "on");
    await touch.touchscreen.tap(12, 210);
    await waitForInk(touch, 0, 184, 55, true);
    await waitForInk(touch, 0, 184, 55, false);
    assert.equal(await touch.locator("[data-studio-active]").count(), 0);
    console.log("PASS " + engine + ": touch stamp fades without activating hover");
  } finally { await touch.close(); }
  const errorPage = await browser.newPage();
  try {
    const response = await errorPage.goto(base + "/phase8-not-found-test");
    assert.equal(response.status(), 404);
    assertSecurityHeaders(response);
    await errorPage.locator("body").waitFor();
    console.log("SECURITY 404 " + engine + ": baseline headers preserved");
  } finally { await errorPage.close(); }
} finally { await browser.close(); }
