import { cpSync, mkdirSync, readFileSync, rmSync } from "node:fs";
const root = new URL("../", import.meta.url);
const output = new URL("public/", root);
const pages = JSON.parse(readFileSync(new URL("src/pages.json", root), "utf8"));
rmSync(output, { recursive: true, force: true });
mkdirSync(output, { recursive: true });
for (const path of [...pages.map(page => page.path), "404.html", "social-preview.html", "styles.css", "site.js", "sitemap.xml", "robots.txt", "assets"]) {
  const destination = new URL(path, output);
  mkdirSync(new URL(".", destination), { recursive: true });
  cpSync(new URL(path, root), destination, { recursive: true });
}
console.log("Exported static website to public/");
