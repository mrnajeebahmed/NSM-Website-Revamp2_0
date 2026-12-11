// Run against the local production build. Simulate the public Host without contacting the live site.
import assert from "node:assert/strict";
import { get } from "node:http";

const domain = "nsmtechnologies.com";
const origin = "https://" + domain;
const port = Number(process.env.PORT || 3001);

function read(path, host = domain) {
  return new Promise((resolve, reject) => {
    get({ hostname: "127.0.0.1", port, path, headers: { Host: host, "User-Agent": "Googlebot" } }, response => {
      let data = "";
      response.setEncoding("utf8");
      response.on("data", chunk => data += chunk);
      response.on("end", () => response.statusCode === 200 ? resolve(data) : reject(new Error(path + " " + response.statusCode)));
    }).on("error", reject);
  });
}

for (const host of [domain, "www." + domain, "preview.example.org", "localhost"]) {
  const live = host === domain || host === "www." + domain;
  const robots = await read("/robots.txt", host);
  const html = await read("/", host);
  assert(robots.includes(live ? "Allow: /" : "Disallow: /"), host + robots);
  assert(html.includes('name="robots" content="' + (live ? "index, follow" : "noindex, nofollow") + '"'), host);
}
const sitemap = await read("/sitemap.xml");
const urls = Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>/g), m => m[1]);
assert(urls.includes(origin + "/products/agentguard"));
const titles = new Set(), descriptions = new Set();
for (const url of urls) {
  const { pathname, origin: base } = new URL(url);
  assert.equal(base, origin);
  const html = await read(pathname);
  const title = html.match(/<title>(.*?)<\/title>/)?.[1];
  const description = html.match(/name="description" content="([^"]+)"/)?.[1];
  assert(title && !titles.has(title), url + " title " + title);
  assert(description && !descriptions.has(description), url + " description");
  titles.add(title);
  descriptions.add(description);
  assert(html.includes('rel="canonical" href="' + url + '"'), url + " canonical");
  assert(html.includes('property="og:url" content="' + url + '"'), url + " social URL");
  assert(html.includes('name="robots" content="index, follow"') && !html.includes('name="robots" content="noindex'), url);
  assert.equal((html.match(/<h1[ >]/g) || []).length, 1, url);
  const graph = Array.from(html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs), m => JSON.parse(m[1]));
  assert(graph.some(item => item["@type"] === "Organization"), url);
  if (/^\/(services|products)\//.test(pathname)) {
    assert(graph.some(item => item["@type"] === "Service" && item.url === url && item.provider["@id"] === origin + "/#organization"), url);
  }
}
console.log(urls.length + " pages and 4 host policies passed");
