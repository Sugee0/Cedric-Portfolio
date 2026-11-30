import { createRequire } from "node:module";
import assert from "node:assert/strict";
import { mkdir, readFile } from "node:fs/promises";
import { scriptHashes } from "./csp-hashes.mjs";
import { join } from "node:path";
const require = createRequire(join(process.env.AUDIT_TOOLS, "package.json"));
const playwright = require("playwright");
const engine = process.argv[2] ?? "chromium";
assert.ok(["chromium", "firefox", "webkit"].includes(engine), "Unsupported browser engine");
const base = "http://127.0.0.1:3000";
const manifest = JSON.parse(await readFile("audit-reports/csp-hashes.json", "utf8"));
const browser = await playwright[engine].launch();
await mkdir("audit-reports/" + engine, { recursive: true });
try {
  for (const width of [320, 375, 390, 640, 768, 1024, 1440]) {
    const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: "reduce" });
    const errors = [];
    const policyEvents = new Set();
    await page.exposeFunction("recordPolicyDirective", directive => { policyEvents.add(directive); });
    await page.addInitScript(() => document.addEventListener("securitypolicyviolation", event => { void window.recordPolicyDirective(event.disposition + ":" + event.effectiveDirective); }));
    page.on("pageerror", error => errors.push(error.message));
    try {
      const response = await page.goto(base);
      const enforced = response.headers()["content-security-policy"];
      assert.deepEqual(scriptHashes(await response.text()), manifest["index.html"], "Served homepage differs from trusted build");
      for (const hash of manifest["index.html"]) assert.ok(enforced.includes(hash), "Missing homepage hash");
      assert.equal(response.headers()["content-security-policy-report-only"], undefined);
      assert.ok(enforced.includes("default-src 'self'"));
      assert.ok(enforced.includes("script-src 'self' 'sha256-"));
      assert.ok(!enforced.split(";").find(d => d.trim().startsWith("script-src ")).includes("unsafe-inline"));
      for (const [name, expected] of Object.entries({
        "x-content-type-options": "nosniff",
        "x-frame-options": "DENY",
        "referrer-policy": "strict-origin-when-cross-origin",
        "permissions-policy": "camera=(), microphone=(), geolocation=()"
      })) assert.equal(response.headers()[name], expected);
      assert.equal(response.headers()["x-powered-by"], undefined);
      assert.ok(response.headers()["content-security-policy"]?.includes("frame-ancestors 'none'"));
      await page.locator("h1").waitFor();
      assert.equal(await page.locator(".hero-name").evaluate(el => getComputedStyle(el).animationName), "none");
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
      await page.getByText("Browse coursework", { exact: true }).click();
      for (const summary of await page.getByText("Read case study", { exact: true }).all()) await summary.click();
      const dimensions = await page.evaluate(() => ({ actual: document.documentElement.scrollWidth, viewport: document.documentElement.clientWidth }));
      assert.ok(dimensions.actual <= dimensions.viewport + 1, JSON.stringify(dimensions));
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
      const motion = await page.locator(".hero-name").evaluate(el => {
        const s = getComputedStyle(el);
        return { name: s.animationName, duration: parseFloat(s.animationDuration) };
      });
      assert.equal(motion.name, "editorial-enter");
      assert.ok(motion.duration >= 0.5 && motion.duration <= 1);
      await page.locator(".hero-name").evaluate(async el => {
        await Promise.all(el.getAnimations().map(animation => animation.finished));
      });
      assert.equal(await page.locator(".hero-name").evaluate(el => getComputedStyle(el).opacity), "1");
      const normalDimensions = await page.evaluate(() => ({ actual: document.documentElement.scrollWidth, viewport: document.documentElement.clientWidth }));
      assert.ok(normalDimensions.actual <= normalDimensions.viewport + 1, JSON.stringify(normalDimensions));
      await page.emulateMedia({ reducedMotion: "reduce" });
      assert.equal(await page.locator(".hero-name").evaluate(el => getComputedStyle(el).animationName), "none");
      assert.deepEqual(errors, []);
      assert.deepEqual([...policyEvents], [], "Unexpected CSP violations under hash enforcement");
      // Negative control: an unlisted inline script must not execute.
      await page.evaluate(() => {
        const script = document.createElement("script");
        script.textContent = "window.__cspNegativeControl = true";
        document.head.append(script);
      });
      await page.waitForFunction(() => window.__cspNegativeControl === undefined);
      for (let i = 0; i < 50 && !policyEvents.has("enforce:script-src-elem"); i++) await new Promise(resolve => setTimeout(resolve, 20));
      assert.ok(policyEvents.has("enforce:script-src-elem"), "Expected enforced violation from negative control");
      assert.equal(await page.evaluate(() => window.__cspNegativeControl), undefined);
      console.log("CSP HASH ENFORCEMENT " + engine + " " + width + ": trusted scripts matched, unlisted inline script blocked");
      console.log("PASS " + engine + " viewport " + width + ": layout, navigation, keyboard, anchors, assets, 3 PDF downloads, contact, normal and reduced motion");
    } catch (error) {
      console.error("FAIL", engine, "viewport", width, await page.evaluate(() => ({ hash: location.hash, scrollY, active: document.querySelector("nav [aria-current]")?.textContent, headerHeight: document.querySelector(".site-header")?.getBoundingClientRect().height, workTop: document.getElementById("work")?.getBoundingClientRect().top, contactTop: document.getElementById("contact")?.getBoundingClientRect().top })));
      await page.screenshot({ path: "audit-reports/" + engine + "/failure-" + width + ".png", fullPage: true });
      throw error;
    } finally { await page.close(); }
  }
  const errorPage = await browser.newPage();
  const errorViolations = [];
  await errorPage.exposeFunction("recordErrorCsp", directive => errorViolations.push(directive));
  await errorPage.addInitScript(() => document.addEventListener("securitypolicyviolation", event => void window.recordErrorCsp(event.effectiveDirective)));
  const missing = await errorPage.goto(base + "/phase8-not-found-test");
  assert.equal(missing.status(), 404);
  const errorPolicy = missing.headers()["content-security-policy"];
  const errorHashes = scriptHashes(await missing.text());
  assert.ok(errorHashes.length);
  for (const hash of errorHashes) assert.ok(manifest["_not-found.html"].includes(hash) && errorPolicy.includes(hash), "404 script hash mismatch");
  await errorPage.locator("body").waitFor();
  await errorPage.waitForLoadState("load");
  assert.deepEqual(errorViolations, []);
  console.log("CSP 404 " + engine + ": trusted scripts matched");
  await errorPage.close();
} finally { await browser.close(); }
