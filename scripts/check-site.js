// Run after building. Check the actual output, including files the browser requests.
import assert from "node:assert/strict";
import fs from "node:fs";
import { siteConfig as site } from "../src/config/site.js";
import { allServices } from "../src/data/services.js";
import { categoriesData } from "../src/data/categories.js";
import { guidesData } from "../src/data/guides.js";

const read = file => fs.readFileSync("dist" + file, "utf8");
const pages = new Map();
const titles = new Set();
const descriptions = new Set();
const homepage = site.siteUrl + "/";
const sitemap = read("/sitemap.xml");
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
const crawl = read("/llms.txt");
const targetCount = site.navMenu.length + 1 + categoriesData.length + allServices.length;
assert.equal(urls.length, targetCount);
assert.equal(new Set(urls).size, targetCount);
assert.ok(read("/robots.txt").includes("Sitemap: " + homepage + "sitemap.xml"));

for (const url of urls) {
  assert.ok(url.startsWith(homepage) && url.endsWith("/"), url);
  const path = new URL(url).pathname;
  const html = read(path + "index.html");
  pages.set(path, html);
  assert.ok(crawl.includes("(" + url + ")"), path);
  assert.equal((html.match(/<h1\b/g) || []).length, 1, path);
  assert.ok(html.includes(`rel="canonical" href="${url}"`), path);
  assert.ok(html.includes(`property="og:url" content="${url}"`), path);
  assert.doesNotMatch(html, /noindex|https?:\/\/ayodhyainteriors\.com|\bundefined\b/);
  assert.ok(html.includes(site.telUrl) && html.includes(site.whatsappUrl), path);
  const title = html.match(/<title>(.+?)<\/title>/)?.[1];
  const description = html.match(/name="description" content="([^"]+)"/)?.[1];
  assert.ok(title && !titles.has(title), path);
  assert.ok(description && !descriptions.has(description), path);
  titles.add(title);
  descriptions.add(description);

  const data = JSON.parse(html.match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1]);
  const [business, website, page] = data["@graph"];
  assert.equal(business.telephone, site.phoneRaw);
  assert.equal(website.url, homepage);
  assert.equal(page.url, url);
  if (path !== "/") assert.equal(page.breadcrumb.itemListElement.at(-1).item, url);
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]);
  assert.equal(ids.length, new Set(ids).size, path);
  const service = allServices.find(s => "/" + s.slug + "/" === path);
  if (service) {
    assert.equal(page.mainEntity.url, url);
    assert.equal(page.mainEntity.provider["@id"], business["@id"]);
    assert.ok(html.includes(`<option selected>${service.title}</option>`), path);
    assert.ok(html.includes(encodeURIComponent(service.whatsappPrompt)), path);
    assert.ok(pages.get("/").includes(`href="${path}"`), path);
  }
}

const resources = new Set();
for (const [path, html] of pages) {
  for (const [, value] of html.matchAll(/(?:href|src|data-image|srcset)="([^"]+)"/g)) {
    if (!value.startsWith("/") && !value.startsWith("#")) continue;
    for (const part of value.split(", ")) {
      const { pathname, hash } = new URL(part.split(" ")[0], site.siteUrl + path);
      if (pathname.endsWith("/")) {
        assert.ok(pages.has(pathname), `${path} links to ${pathname}`);
        if (hash) assert.ok(pages.get(pathname).includes(`id="${hash.slice(1)}"`), path + " " + value);
      } else resources.add(pathname);
    }
  }
}
for (const [, value] of sitemap.matchAll(/<image:loc>([^<]+)<\/image:loc>/g)) {
  assert.ok(value.startsWith(homepage));
  resources.add(new URL(value).pathname);
}
for (const [, value] of read("/css/main.css").matchAll(/url\((\/[^)]+)\)/g)) resources.add(value);
for (const file of resources) assert.ok(fs.statSync("dist" + file).size > 0, file);
for (const guide of guidesData) assert.ok(pages.get("/guides/").includes(`id="${guide.slug}"`));
assert.match(read("/404.html"), /name="robots" content="noindex/);
assert.doesNotMatch(read("/404.html"), /rel="canonical"/);
console.log(`Checked ${pages.size} pages, ${resources.size} assets, ${allServices.length} service forms and the 404 page.`);
