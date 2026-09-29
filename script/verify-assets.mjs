import assert from "node:assert/strict";
import { chromium } from "playwright";

// Run against the preview or a locally started production build:
// node script/verify-assets.mjs https://<preview-host> [--development]
const origin = process.argv[2];
assert.ok(origin, "Pass the server origin as the first argument");
const development = process.argv.includes("--development");

const canonical = await fetch(`${origin}/as600?unused=1&utm_source=asset-test`, {
  redirect: "manual",
});
assert.equal(canonical.status, 301);
assert.equal(canonical.headers.get("location"), "/as600?utm_source=asset-test");

if (development) {
  for (const name of ["image_1769200928561.webp", "image_1769200439406.webp"]) {
    const assetPath = `/@fs${process.cwd()}/attached_assets/${name}`;
    for (const query of ["import", "import&t=123", "url&import"]) {
      const response = await fetch(`${origin}${assetPath}?${query}`, { redirect: "manual" });
      assert.equal(response.status, 200, `${assetPath}?${query} must not redirect`);
      assert.match(response.headers.get("content-type"), /javascript/);
      assert.match(await response.text(), /export default/);
    }
  }
}

const browser = await chromium.launch({ headless: true });
try {
  const page = await browser.newPage();
  for (const route of ["/as600", "/arisun-as600", "/mtr02", "/dl301", "/h89evo", "/r02-pro-trailer-175-195", "/continental-ecoplus-hs3"]) {
    const errors = [];
    const onError = (error) => errors.push(error.message);
    page.on("pageerror", onError);
    const response = await page.goto(`${origin}${route}`, { waitUntil: "networkidle" });
    assert.equal(response.status(), 200, route);
    await page.locator("header img").first().waitFor();
    // Trigger any lazily loaded product/footer images before checking decoding.
    await page.evaluate(async () => {
      for (const image of document.images) {
        image.loading = "eager";
        await image.decode().catch(() => {});
      }
    });
    const images = await page.locator("img").evaluateAll((nodes) =>
      nodes.map((image) => ({
        src: image.currentSrc || image.src,
        loaded: image.complete && image.naturalWidth > 0,
      })),
    );
    assert.ok(images.length >= 3, `${route}: expected header, product and footer images`);
    assert.deepEqual(images.filter((image) => !image.loaded), [], `${route}: broken images`);
    assert.deepEqual(errors, [], `${route}: browser errors`);
    page.off("pageerror", onError);
    console.log(`${route}: ${images.length} images decoded successfully`);
  }
} finally {
  await browser.close();
}