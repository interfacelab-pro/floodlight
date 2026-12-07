// Builds the Floodlight Season Pack PDFs, Etsy listing photos and an Etsy upload kit into products/season-pack/.
// Usage: node scripts/season-pack/build.mjs [u6 u8 u10 u12] [--no-images]
// Needs Google Chrome (set CHROME=/path/to/chrome if it isn't in /Applications) and an internet
// connection for the fonts. The output folder is git-ignored: these are paid products.
import { build } from "esbuild";
import { execFileSync } from "node:child_process";
import {
  copyFileSync,
  mkdirSync,
  rmSync,
  writeFileSync,
  statSync,
} from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../..",
);
const out = path.join(root, "products/season-pack");
const tmp = path.join(out, ".build");
const CHROME =
  process.env.CHROME ??
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

const args = process.argv.slice(2);
const noImages = args.includes("--no-images");
const only = args.filter((a) => !a.startsWith("--"));

mkdirSync(tmp, { recursive: true });
await build({
  entryPoints: [path.join(root, "scripts/season-pack/render.tsx")],
  bundle: true,
  platform: "node",
  format: "esm",
  outfile: path.join(tmp, "render.mjs"),
  jsx: "automatic",
  loader: { ".webp": "empty" },
  external: ["react", "react-dom", "react/*", "react-dom/*"],
  tsconfig: path.join(root, "tsconfig.json"),
  logLevel: "warning",
});
const r = await import(
  pathToFileURL(path.join(tmp, "render.mjs")).href + `?t=${Date.now()}`
);

function chrome(extra, file) {
  return execFileSync(
    CHROME,
    [
      "--headless=new",
      "--disable-gpu",
      "--no-first-run",
      "--no-default-browser-check",
      "--hide-scrollbars",
      `--user-data-dir=${path.join(tmp, "chrome")}`,
      "--virtual-time-budget=20000",
      ...extra,
      pathToFileURL(file).href,
    ],
    { stdio: ["ignore", "pipe", "pipe"], maxBuffer: 64 * 1024 * 1024 },
  ).toString();
}

const ages = only.length ? only : r.AGES;
let problems = 0;
for (const age of ages) {
  // 1. Check every page fits.
  const checkFile = path.join(tmp, `${age}-check.html`);
  writeFileSync(checkFile, r.packHtml(age, true));
  const dom = chrome(["--dump-dom"], checkFile);
  const overflow = dom.match(/data-overflow="([^"]*)"/)?.[1] ?? "unknown";
  const pages = dom.match(/data-pages="(\d+)"/)?.[1] ?? "?";
  if (overflow !== "none") {
    problems++;
    console.log(`✗ ${age}: text runs off page(s) ${overflow} (page:pixels)`);
  }
  // Drill card lines are meant to be read at a glance: each step and adjustment fits on one line.
  const wrapped = JSON.parse(
    decodeURIComponent(dom.match(/data-wrapped="([^"]*)"/)?.[1] ?? "%5B%5D"),
  );
  if (wrapped.length) {
    problems++;
    console.log(`✗ ${age}: drill card lines that wrap onto two lines:`);
    for (const t of wrapped) console.log(`    ${t}`);
  }

  // 2. The PDF.
  const htmlFile = path.join(tmp, `${age}.html`);
  writeFileSync(htmlFile, r.packHtml(age));
  const pdf = path.join(out, `floodlight-${age}-season-pack.pdf`);
  chrome(["--no-pdf-header-footer", `--print-to-pdf=${pdf}`], htmlFile);
  console.log(
    `✓ ${age}: ${pages} pages, ${(statSync(pdf).size / 1024 / 1024).toFixed(1)} MB → ${path.relative(root, pdf)}`,
  );

  // 3. Listing photos.
  if (!noImages) {
    const dir = path.join(out, "listing-photos");
    mkdirSync(dir, { recursive: true });
    for (const img of r.listingImages(age)) {
      const f = path.join(tmp, `${img.name}.html`);
      writeFileSync(f, img.html);
      chrome(
        [
          "--window-size=2000,2500",
          `--screenshot=${path.join(dir, `${img.name}.png`)}`,
        ],
        f,
      );
    }
    console.log(`  photos → ${path.relative(root, dir)}/${age}-*.png`);
  }
}
if (!noImages && !only.length) {
  const dir = path.join(out, "listing-photos");
  for (const img of r.bundleImages()) {
    const f = path.join(tmp, `${img.name}.html`);
    writeFileSync(f, img.html);
    chrome(
      [
        "--window-size=2000,2500",
        `--screenshot=${path.join(dir, `${img.name}.png`)}`,
      ],
      f,
    );
  }
  console.log(
    `  bundle photo → products/season-pack/listing-photos/bundle-1-hero.png`,
  );
}
// 4. The Etsy upload kit: one folder per listing with its PDF(s), photos in upload order and listing text.
if (!noImages && !only.length) {
  const kit = path.join(out, "etsy-upload-kit");
  rmSync(kit, { recursive: true, force: true });
  for (const l of r.etsyListings()) {
    const dir = path.join(kit, l.folder);
    mkdirSync(dir, { recursive: true });
    for (const pdf of l.pdfs)
      copyFileSync(path.join(out, pdf), path.join(dir, pdf));
    l.photos.forEach((p, i) =>
      copyFileSync(
        path.join(out, "listing-photos", `${p}.png`),
        path.join(dir, `photo-${i + 1}.png`),
      ),
    );
    writeFileSync(path.join(dir, "listing.txt"), r.listingText(l) + "\n");
  }
  const zip = path.join(out, "floodlight-etsy-upload-kit.zip");
  rmSync(zip, { force: true });
  execFileSync("zip", ["-qr", zip, "."], { cwd: kit });
  console.log(
    `  Etsy kit → ${path.relative(root, kit)}/ and ${path.relative(root, zip)}`,
  );
}
if (!process.env.KEEP_BUILD)
  rmSync(path.join(tmp, "chrome"), { recursive: true, force: true });
process.exit(problems ? 1 : 0);
