// Takes a picture of the README on each of my GitHub repos so the
// Projects section can use them as images. Run with: npm run screenshots
import { chromium } from "playwright";
import { mkdir, rm } from "fs/promises";

const GITHUB_USER = "LijKott";
const OUT_DIR = "public/readme-shots";
const PADDING = 16;
// Same shape as the project images on the site (160 x 100)
const ASPECT_RATIO = 160 / 100;

const res = await fetch("https://api.github.com/users/" + GITHUB_USER + "/repos?per_page=100");
if (!res.ok) throw new Error("GitHub request failed: " + res.status);
const repos = (await res.json()).filter((repo) => !repo.fork && repo.name != GITHUB_USER);

await rm(OUT_DIR, { recursive: true, force: true });
await mkdir(OUT_DIR, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 900 }, colorScheme: "dark" });

for (const repo of repos) {
  await page.goto(repo.html_url, { waitUntil: "domcontentloaded" });
  const readme = page.locator("article.markdown-body").first();

  if (!(await readme.count())) {
    console.log("No README, skipping " + repo.name);
    continue;
  }

  const box = await readme.boundingBox();
  const width = box.width + PADDING * 2;
  await page.screenshot({
    path: OUT_DIR + "/" + repo.name + ".png",
    fullPage: true,
    clip: { x: box.x - PADDING, y: box.y - PADDING, width: width, height: width / ASPECT_RATIO },
  });
  console.log("Saved " + repo.name);
}

await browser.close();
