import { cp, mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";

const scriptDirectory = dirname(fileURLToPath(import.meta.url));
const mobileDirectory = resolve(scriptDirectory, "..");
const siteDirectory = resolve(mobileDirectory, "..");
const webDirectory = resolve(mobileDirectory, "www");
const siteFiles = [
  "index.html",
  "privacy.html",
  "running.html",
  "sviluppo-x-casa.html",
  "sviluppo-x2.html",
  "manifest.json",
  "sw.js",
  "css",
  "images",
  "js"
];

await mkdir(webDirectory, { recursive: true });
for (const entry of siteFiles) {
  await cp(resolve(siteDirectory, entry), resolve(webDirectory, entry), {
    recursive: true,
    force: true
  });
}

const runningHtmlPath = resolve(webDirectory, "running.html");
const runningHtml = await readFile(runningHtmlPath, "utf8");
const runningScript = /(<script\s+src=["']js\/running\.js[^>]*><\/script>)/;
if (!runningScript.test(runningHtml)) {
  throw new Error("Cannot find the running.js script tag in the copied running.html.");
}
await writeFile(
  runningHtmlPath,
  runningHtml.replace(runningScript, '<script src="js/native-gps.js"></script>\n  $1')
);

await build({
  entryPoints: [resolve(mobileDirectory, "native-gps-entry.js")],
  bundle: true,
  outfile: resolve(webDirectory, "js/native-gps.js"),
  platform: "browser",
  format: "iife",
  target: ["es2020"],
  legalComments: "none"
});
