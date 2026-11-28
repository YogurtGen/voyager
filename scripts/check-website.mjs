import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";

const root = fileURLToPath(new URL("../website/", import.meta.url));
const html = readFileSync(path.join(root, "index.html"), "utf8");
const css = readFileSync(path.join(root, "site.css"), "utf8");
const source = JSON.parse(readFileSync(path.join(root, "SOURCE.json"), "utf8"));
assert.equal(source.repository, "https://github.com/YogurtGen/WaterConsole");
assert(
  source.adaptation?.includes("Voyager"),
  "Record the Voyager adaptation alongside upstream attribution",
);
const theme = {
  bg: "#05070d",
  panel: "#10192a",
  ink: "#f4f7ff",
  muted: "#a7b5d1",
  signal: "#72a7ff",
  action: "#275fc9",
  gold: "#e8c77a",
};
for (const [token, value] of Object.entries(theme)) {
  assert(
    css.includes(`--${token}: ${value};`),
    `Voyager ${token} token must match the app palette`,
  );
}
assert(
  !/#(?:83e8b3|a1f1c5|101512|18201b)\b/i.test(css + html),
  "Remove WaterConsole's mint and olive brand colors",
);
const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
assert.equal(new Set(ids).size, ids.length, "Duplicate HTML IDs");
for (const match of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
  const target = match[1];
  if (target.startsWith("#")) {
    if (target.length > 1)
      assert(ids.includes(target.slice(1)), `Missing anchor ${target}`);
    continue;
  }
  if (/^https?:/.test(target)) continue;
  assert(
    existsSync(path.resolve(root, target.split("?")[0])),
    `Missing resource ${target}`,
  );
}
for (const match of css.matchAll(/url\(['"]?([^'"\)]+)['"]?\)/g))
  assert(
    existsSync(path.resolve(root, match[1])),
    `Missing CSS asset ${match[1]}`,
  );
const actions = [
  ...html.matchAll(
    /<div class="(?:hero-actions hero-in|download-actions)">([\s\S]*?)<\/div>/g,
  ),
];
assert.equal(actions.length, 2, "Hero and download actions must be present");
for (const [, content] of actions) {
  assert(
    content.includes("YogurtGen/voyager/releases/latest"),
    "Download must target Voyager",
  );
  assert(
    content.includes("https://yapp.ink/fensulix") &&
      content.includes("Support us"),
    "Support us must remain beside download",
  );
}
assert.equal(
  (html.match(/href="https:\/\/yapp.ink\/fensulix"/g) || []).length,
  3,
);
assert(
  !html.includes("disc-carousel") && !html.includes("space-canvas"),
  "The previous custom concept must be removed",
);
assert(
  html.includes(
    "Version " +
      JSON.parse(
        readFileSync(new URL("../package.json", import.meta.url), "utf8"),
      ).version,
  ),
  "Website release metadata must match the public Voyager package",
);
assert(
  html.includes("Your own <span>console.</span>") &&
    html.includes("THE WATERCONSOLE UPGRADE"),
  "Hero must describe Voyager's identity",
);
assert(
  html.includes("3D disc collection") &&
    html.includes("Codex or Claude Code") &&
    html.includes("validation toolkit"),
  "Describe Voyager's collection and actual AI workflow",
);
function luminance(hex) {
  const rgb = hex
    .slice(1)
    .match(/../g)
    .map((x) => parseInt(x, 16) / 255)
    .map((x) => (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4));
  return rgb[0] * 0.2126 + rgb[1] * 0.7152 + rgb[2] * 0.0722;
}
for (const [foreground, background] of [
  [theme.ink, theme.action],
  [theme.muted, theme.panel],
  [theme.signal, theme.bg],
  [theme.gold, theme.bg],
]) {
  const a = luminance(foreground),
    b = luminance(background);
  assert(
    (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05) >= 4.5,
    `Text contrast: ${foreground} on ${background}`,
  );
}
assert(
  /\.studio-release\s*>\s*img\s*\{[^}]*height:\s*auto/.test(css),
  "Studio screenshot must preserve its natural ratio",
);
execFileSync(process.execPath, ["--check", path.join(root, "site.js")], {
  stdio: "pipe",
});
const workflow = readFileSync(
  new URL("../.github/workflows/pages.yml", import.meta.url),
  "utf8",
);
assert(
  workflow.includes("node scripts/build-website.mjs") &&
    workflow.includes("path: ${{ steps.site.outputs.directory }}"),
);
console.log(
  "PASS Voyager palette and text contrast, product copy, upstream attribution, assets, anchors, release links/version, adjacent support, screenshot ratio, script syntax and Pages artifact scope.",
);
