import assert from "node:assert/strict";
import { chromium } from "playwright";

// Simulate the API and Meta transport; never send test emails or real events.
const browser = await chromium.launch({ headless: true });
const base = "http://127.0.0.1:8799";
try {
  for (const placement of ["hero", "bottom"]) {
    for (const size of ["1–2 trucks", "3–10 trucks", "11–25 trucks", "25+ trucks"]) {
      const page = await browser.newPage();
      await page.route("**/*", route=>route.request().url().startsWith(base+'/') ? route.continue() : route.abort());
      await page.route("**/connect.facebook.net/**", route => route.fulfill({
        contentType: "application/javascript", body: "",
      }));
      let outcome = "failure";
      let requests = 0;
      let release;
      await page.route("**/api/landing-quote", async route => {
        requests++;
        assert.equal(route.request().postDataJSON().fleetSize, size);
        if (outcome === "success") await new Promise(resolve => { release = resolve; });
        await route.fulfill({
          status: outcome === "failure" ? 500 : 201,
          contentType: "application/json",
          body: JSON.stringify({ success: outcome === "success" }),
        });
      });
      await page.goto(`${base}/landing`);
      await page.waitForFunction(() => window.fbq?.queue?.some(x => x[2] === "PageView"));
      await page.evaluate(() => {
        window.recordedEvents = window.fbq.queue.filter(x => x[0] === "trackSingle")
          .map(args => ({ args, path: location.pathname }));
        window.fbq.callMethod = (...args) => {
          window.recordedEvents.push({ args, path: location.pathname });
        };
      });
      const leads = () => page.evaluate(() => window.recordedEvents.filter(x => x.args[2] === "Lead"));
      const form = placement === "bottom"
        ? page.locator("#contact form")
        : page.locator("form:visible").first();
      const submit = form.getByRole("button", { name: "Get FREE Quote", exact: true });
      await submit.click();
      assert.equal(requests, 0);
      assert.equal((await leads()).length, 0);
      await form.getByLabel("Name (required)", { exact: true }).fill("Test Buyer");
      await form.getByLabel("Email (required)", { exact: true }).fill("test@example.com");
      await form.getByLabel("Phone (required)", { exact: true }).fill("3235550123");
      for (const [index, value] of ["Owner-Operator", size, "Steer Tires", "ASAP"].entries()) {
        await form.getByRole("combobox").nth(index).click();
        await page.getByRole("option", { name: value, exact: true }).click();
      }
      await form.getByPlaceholder("What tire size are you looking for?").fill("11R22.5");
      await form.getByRole("checkbox").click();
      for (const failure of ["failure", "rejected"]) {
        outcome = failure;
        await submit.click();
        await form.getByRole("alert").filter({ hasText: "problem submitting" }).waitFor();
        assert.equal((await leads()).length, 0);
        assert.equal(new URL(page.url()).pathname, "/landing");
      }
      outcome = "success";
      await submit.click();
      await page.waitForTimeout(100);
      assert.equal((await leads()).length, 0, "No Lead before server acceptance");
      // Synthetic duplicate submit tests the in-flight guard even if native button is disabled.
      await form.evaluate(el => el.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true })));
      assert.equal(requests, 3);
      release();
      await page.waitForURL("**/thanks");
      const events = await leads();
      const qualified = ["11–25 trucks", "25+ trucks"].includes(size);
      assert.equal(events.length, qualified ? 1 : 0);
      for (const event of events) {
        assert.equal(event.args[1], "1020315840983599");
        assert.equal(event.path, "/landing", "Lead must fire before navigation");
      }
      assert.equal(await page.evaluate(() => window.recordedEvents.filter(x => x.args[2] === "PageView").length), 1);
      console.log(`PASS ${placement}: ${size}; invalid, HTTP failure, rejected response, pending, duplicate, success; Lead=${events.length}`);
      await page.close();
    }
  }
} finally {
  await browser.close();
}
