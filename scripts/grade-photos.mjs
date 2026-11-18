// One shared "Floodlight" look for every photo: same exposure, one grass colour, matte tone
// curve, muted colour, a green-to-cream split tone from the brand palette, and fine grain.
//
// Usage:
//   node scripts/grade-photos.mjs <folder of originals> public/photos <preview.jpg>
//   node scripts/grade-photos.mjs <folder of originals> public/photos/articles <preview.jpg> articles
// Originals must be named full-<name>.jpg. To add a photo, add a line to the right set below
// (name, max width) and run it again, then set its focus point where it's used.
// Article covers also get a 1200 × 630 "<name>-share.jpg" for link previews, cropped
// around the same focus point (x%, y%) the article page uses.
import path from "node:path";
import sharp from "sharp";
const [src, out, preview, set = "site"] = process.argv.slice(2);
// Photos are kept at their original shape (no crop here). Each page crops them with CSS
// and a focus point, so the main subject (kids, ball, coach) stays in frame on every screen.
const SETS = {
  site: [
    ["coach-huddle", 1600],
    ["sunny-park", 1800],
    ["first-kick", 1600],
    ["young-team", 1400],
    ["drill-circle", 1800],
  ],
  // Cover photos for the articles in lib/articles/ (keep the focus points in step with them).
  articles: [
    ["rules-7v7", 1600, [50, 55]],
    ["rules-9v9", 1600, [50, 50]],
    ["rules-4v4", 1100, [50, 52]],
    ["positions-7v7", 1600, [50, 55]],
    ["positions-9v9", 1600, [55, 55]],
    ["bunching-up", 1600, [50, 60]],
    ["playing-time", 1100, [50, 38]],
    ["first-practice", 1600, [35, 68]],
    ["build-out-line", 1600, [38, 55]],
    ["positions-kids", 1600, [50, 55]],
    ["brave-on-ball", 1600, [50, 40]],
    ["welcome-letter", 1600, [50, 50]],
  ],
  // One photo per age guide (lib/coaching/guides.ts): its card on /guides, the top of its page
  // and its link preview. Run with: ... public/photos/guides <preview.jpg> guides
  guides: [
    ["guide-u6", 1600, [45, 55]],
    ["guide-u8", 1600, [50, 55]],
    ["guide-u10", 1600, [55, 25]],
    ["guide-u12", 1600, [42, 42]],
  ],
};
const jobs = SETS[set];
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
const SHADOW = hex("#123a22"); // brand pitch-deep
const MID = hex("#b98f63"); // warm leather
const HIGH = hex("#f6f3ea"); // brand cream
const lerp = (a, b, t) => a + (b - a) * t;
// Grass looks different in every photo (dry, turf, golden hour). Pull every green toward
// one shared grass hue and cap how vivid it can be, so all fields read as the same pitch.
const GRASS_HUE = 100; // degrees
function harmoniseGreen([r, g, b]) {
  const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2, d = max - min;
  if (d < 1e-6) return [r, g, b];
  let s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  h = (h * 60 + 360) % 360;
  if (h < 60 || h > 175) return [r, g, b];
  // Strongest effect in the middle of the green range, fading out at the edges.
  const w = Math.min(1, Math.min(h - 60, 175 - h) / 25);
  h = lerp(h, GRASS_HUE, 0.7 * w);
  s = Math.min(s, lerp(s, 0.32, w));
  const c = (1 - Math.abs(2 * l - 1)) * s, x = c * (1 - Math.abs(((h / 60) % 2) - 1)), m = l - c / 2;
  const [r1, g1, b1] = h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] : [0, x, c];
  return [r1 + m, g1 + m, b1 + m];
}
function gradientMap(l) {
  return l < 0.5 ? SHADOW.map((c, i) => lerp(c, MID[i], l / 0.5)) : MID.map((c, i) => lerp(c, HIGH[i], (l - 0.5) / 0.5));
}
// Seeded noise so every export gets identical grain.
let seed = 7;
const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

(async () => {
  for (const [name, w] of jobs) {
    const { data, info } = await sharp(path.join(src, `full-${name}.jpg`))
      .resize({ width: w })
      .normalise({ lower: 1, upper: 99 })
      .removeAlpha()
      .raw()
      .toBuffer({ resolveWithObject: true });
    // 1. Same exposure: gamma so the average brightness lands on 0.47.
    let sum = 0;
    for (let i = 0; i < data.length; i += 3) sum += (0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2]) / 255;
    const mean = sum / (data.length / 3);
    const gamma = Math.min(1.3, Math.max(0.5, Math.log(0.47) / Math.log(mean)));
    seed = 7;
    const outBuf = Buffer.alloc(data.length);
    for (let i = 0; i < data.length; i += 3) {
      let rgb = harmoniseGreen([data[i] / 255, data[i + 1] / 255, data[i + 2] / 255].map((c) => Math.pow(c, gamma)));
      let l = 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
      // 2. Muted colour: 80% saturation.
      rgb = rgb.map((c) => lerp(l, c, 0.8));
      // 3. Split tone toward the brand palette (28%).
      const g = gradientMap(l);
      rgb = rgb.map((c, k) => lerp(c, g[k], 0.28));
      // 4. Matte curve: lifted blacks, softened whites.
      rgb = rgb.map((c) => 0.07 + c * 0.88);
      // 5. Fine grain.
      const n = (rand() - 0.5) * 0.035;
      for (let k = 0; k < 3; k++) outBuf[i + k] = Math.max(0, Math.min(255, Math.round((rgb[k] + n) * 255)));
    }
    await sharp(outBuf, { raw: { width: info.width, height: info.height, channels: 3 } })
      .webp({ quality: 76 })
      .toFile(path.join(out, `${name}.webp`));
    console.log(name, `mean ${mean.toFixed(2)} gamma ${gamma.toFixed(2)}`);
  }
  // Link-preview crops (1200 × 630) around each cover's focus point.
  for (const [name, , focus] of jobs) {
    if (!focus) continue;
    const file = path.join(out, `${name}.webp`);
    const { width, height } = await sharp(file).metadata();
    const scale = Math.max(1200 / width, 630 / height);
    const w = Math.round(width * scale), h = Math.round(height * scale);
    const left = Math.min(w - 1200, Math.max(0, Math.round((focus[0] / 100) * w - 600)));
    const top = Math.min(h - 630, Math.max(0, Math.round((focus[1] / 100) * h - 315)));
    await sharp(file).resize(w, h).extract({ left, top, width: 1200, height: 630 }).jpeg({ quality: 80, mozjpeg: true }).toFile(path.join(out, `${name}-share.jpg`));
  }
  // Side-by-side preview of every photo in the set.
  const comps = [];
  let x = 0;
  for (const [name] of jobs) {
    const b = await sharp(path.join(out, `${name}.webp`)).resize({ height: 300 }).jpeg().toBuffer();
    const m = await sharp(b).metadata();
    comps.push({ input: b, left: x, top: 0 });
    x += m.width;
  }
  await sharp({ create: { width: x, height: 300, channels: 3, background: "#fff" } }).composite(comps).jpeg({ quality: 82 }).toFile(preview);
})();
