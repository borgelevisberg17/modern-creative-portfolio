import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const HOST = "cachiluvia.com";
const KEY = "7a9ad3fbc4dd987314274d51107a5735";
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const sitemapPath = resolve(import.meta.dirname, "..", "public/sitemap.xml");

const xml = readFileSync(sitemapPath, "utf8");
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

if (urlList.length === 0) {
  console.error("No URLs found in public/sitemap.xml");
  process.exit(1);
}

const payload = {
  host: HOST,
  key: KEY,
  keyLocation: KEY_LOCATION,
  urlList,
};

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify(payload),
});

const text = await res.text();
console.log(`IndexNow status: ${res.status} (${urlList.length} URLs)`);
if (text) console.log("Response:", text);
if (!res.ok) {
  process.exit(1);
}
