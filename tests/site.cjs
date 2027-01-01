const { chromium } = require("playwright"),
  fs = require("fs"),
  http = require("http"),
  path = require("path"),
  assert = require("node:assert");
const root = path.resolve("out");
fs.mkdirSync(".work", { recursive: true });
const server = http.createServer((req, res) => {
  let pathname = new URL(req.url, "http://localhost").pathname;
  let rel = pathname.replace(/^\/saap\//, "");
  const file = path.resolve(
    root,
    rel + (rel === "" || rel.endsWith("/") ? "index.html" : ""),
  );
  if (
    !file.startsWith(root + path.sep) ||
    !fs.existsSync(file) ||
    !fs.statSync(file).isFile()
  ) {
    res.writeHead(404);
    return res.end("Not found");
  }
  res.setHeader(
    "Content-Type",
    {
      ".html": "text/html; charset=utf-8",
      ".mp4": "video/mp4",
      ".webm": "video/webm",
      ".js": "application/javascript",
      ".css": "text/css",
      ".png": "image/png",
      ".svg": "image/svg+xml",
      ".jpg": "image/jpeg",
      ".woff2": "font/woff2",
    }[path.extname(file)] || "application/octet-stream",
  );
  fs.createReadStream(file).pipe(res);
});
(async () => {
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  const base =
    process.env.LIVE || "http://127.0.0.1:" + server.address().port + "/saap";
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  const pages = require("../components/search.json");
  const failures = [];
  try {
    for (const width of [1440, 390]) {
      const page = await browser.newPage({
        viewport: { width, height: 890 },
        hasTouch: width === 390,
        reducedMotion: width === 390 ? "reduce" : "no-preference",
      });
      page.setDefaultTimeout(5000);
      page.on("pageerror", (e) =>
        failures.push("error " + page.url() + " " + e.message.slice(0, 200)),
      );
      page.on("response", (r) => {
        if (r.status() >= 400 && r.url().startsWith(base))
          failures.push("http " + r.url());
      });
      await page.route("https://maps.google.com/**", (r) =>
        r.fulfill({ body: "map" }),
      );
      for (const { route } of pages) {
        await page.goto(base + route, {
          waitUntil: "domcontentloaded",
          timeout: 35000,
        });
        await page.waitForSelector("body.enhanced");
        await page.locator(".preloader").waitFor({ state: "hidden" });
        const result = await page.evaluate(async () => {
          await document.fonts.ready;
          const imgs = [...document.images];
          imgs.forEach((i) => (i.loading = "eager"));
          await Promise.allSettled(imgs.map((i) => i.decode()));
          const html = document.documentElement;
          return {
            overflow: html.scrollWidth - innerWidth,
            bad: imgs.filter((i) => !i.naturalWidth).map((i) => i.src),
            links: [...document.links].map((a) => a.getAttribute("href")),
            content:
              document.body.innerText.includes("soomrohanzlla@gmail.com") &&
              document.body.innerText.includes("+92 3106387577"),
            sections: document.querySelectorAll("section").length,
          };
        });
        const bad = result.links.filter((h) => {
          if (/^(mailto:|tel:|https:)/.test(h)) return false;
          const [p, a] = h.split("#");
          const f =
            "out" +
            (p ? p.slice(5) : route) +
            (p.endsWith(".html") ? "" : "index.html");
          return (
            (p && !p.startsWith("/saap/")) ||
            !fs.existsSync(f) ||
            (a && !fs.readFileSync(f, "utf8").includes('id="' + a + '"'))
          );
        });
        if (
          result.overflow > 0 ||
          bad.length ||
          result.bad.length ||
          !result.content
        )
          failures.push([
            width,
            route,
            bad,
            result.overflow,
            result.bad,
            result.content,
          ]);
        if (
          [
            "/",
            "/contact/",
            "/index-2/",
            "/portfolio/",
            "/index-3/",
            "/pricing/",
          ].includes(route)
        )
          await page.screenshot({
            path: ".work/" + width + route.replaceAll("/", "-") + ".png",
          });
        if (route === "/") {
          await page.locator(".search-item a").click();
          await page.locator("#search-modal input").waitFor();
          await page.locator("#search-modal input").fill("portfolio");
          await page.locator("#search-modal .results a").first().waitFor();
          await page.locator('[aria-label="Close search"]').click();
          await page.locator("#search-modal").waitFor({ state: "hidden" });
          if (width === 390) {
            await page.locator(".navbar-toggler").click();
            await page.locator(".dd-trigger").first().click();
            await page
              .locator(".sub-menu a")
              .first()
              .waitFor({ state: "visible" });
            await page.locator(".navbar-close").click();
          }
          await page
            .locator(".testimonial-slider-one.slick-initialized")
            .waitFor();
        }
        if (route === "/blog-details/") {
          await page.locator(".video-popup").click();
          await page.locator(".mfp-content video").waitFor();
          await page.waitForFunction(
            () => document.querySelector(".mfp-content video")?.currentTime > 0,
          );
          await page.keyboard.press("Escape");
        }
        if (route === "/pricing/") {
          await page.locator(".switch-box").click();
          await page
            .locator(".price-two")
            .first()
            .waitFor({ state: "visible" });
        }
        if (route === "/faq/") {
          await page.locator('a[data-target="#collapseOne"]').click();
          await page.locator("#collapseOne.show").waitFor();
        }
        console.log(width, route, result.sections);
      }
      await page.close();
    }
  } finally {
    console.log("issues", JSON.stringify(failures));
    if (failures.length) process.exitCode = 1;
    await browser.close();
  }
})()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(() => server.close());
