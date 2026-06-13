import puppeteer from "puppeteer-core";

const chrome = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const browser = await puppeteer.launch({ executablePath: chrome, headless: "new" });
const page = await browser.newPage();

const width = parseInt(process.argv[2] || "1440", 10);
const height = parseInt(process.argv[3] || "900", 10);
const out = process.argv[4] || "/tmp/pp-full.png";

await page.setViewport({ width, height, deviceScaleFactor: 1 });
await page.goto("http://localhost:3050", { waitUntil: "networkidle0" });

// scroll through the page to trigger whileInView reveals
await page.evaluate(async () => {
  document.documentElement.style.scrollBehavior = "auto";
  const step = 600;
  for (let y = 0; y <= document.body.scrollHeight; y += step) {
    window.scrollTo(0, y);
    await new Promise((r) => setTimeout(r, 120));
  }
  window.scrollTo(0, 0);
  await new Promise((r) => setTimeout(r, 800));
});

await page.screenshot({ path: out, fullPage: true });
await browser.close();
console.log("saved", out);
