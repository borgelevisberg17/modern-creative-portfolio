import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const SITE_URL = "https://cachiluvia.com";
const rootDir = resolve(import.meta.dirname, "..");
const siteDataPath = resolve(rootDir, "src/lib/site-data.ts");
const sitemapPath = resolve(rootDir, "public/sitemap.xml");

const source = readFileSync(siteDataPath, "utf8");
const lastmod = new Date().toISOString().slice(0, 10);

function extractBetween(startMarker, endMarker) {
  const start = source.indexOf(startMarker);
  if (start === -1) return "";
  const end = endMarker ? source.indexOf(endMarker, start + startMarker.length) : source.length;
  return source.slice(start, end === -1 ? source.length : end);
}

const servicesBlock = extractBetween("export const services:", "export const projects:");
const projectsBlock = extractBetween("export const projects:", "export const company");
const processBlock = extractBetween("export const processSteps:", "export const serviceDetails");

const serviceIds = [...servicesBlock.matchAll(/^\s*id:\s*"([^"]+)"/gm)].map((m) => m[1]);
const projectSlugs = [...projectsBlock.matchAll(/^\s*slug:\s*"([^"]+)"/gm)].map((m) => m[1]);
const processIds = [...processBlock.matchAll(/^\s*id:\s*"([^"]+)"/gm)].map((m) => m[1]);

const urls = [
  { path: "/", priority: "1.0" },
  { path: "/sobre", priority: "0.8" },
  { path: "/servicos", priority: "0.9" },
  { path: "/portfolio", priority: "0.9" },
  { path: "/processo", priority: "0.8" },
  { path: "/contacto", priority: "0.8" },
  { path: "/privacidade", priority: "0.4" },
  ...projectSlugs.map((slug) => ({ path: `/portfolio/${slug}`, priority: "0.7" })),
  ...serviceIds.map((id) => ({ path: `/servicos/${id}`, priority: "0.7" })),
  ...processIds.map((id) => ({ path: `/processo/${id}`, priority: "0.6" })),
];

const seen = new Set();
const uniqueUrls = urls.filter((entry) => {
  if (seen.has(entry.path)) return false;
  seen.add(entry.path);
  return true;
});

const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...uniqueUrls.map(
    (entry) =>
      `  <url><loc>${SITE_URL}${entry.path}</loc><lastmod>${lastmod}</lastmod><priority>${entry.priority}</priority></url>`,
  ),
  "</urlset>",
  "",
].join("\n");

writeFileSync(sitemapPath, xml, "utf8");
console.log(
  `Generated sitemap.xml with ${uniqueUrls.length} URLs (${projectSlugs.length} projects, ${serviceIds.length} services, ${processIds.length} process steps).`,
);
