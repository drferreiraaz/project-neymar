import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const srcDir = "public/images";
const outDir = "public/images/opt";
await fs.mkdir(outDir, { recursive: true });

const files = (await fs.readdir(srcDir)).filter((f) => f.endsWith(".jpg"));
const manifest = {};

for (const file of files) {
  const name = path.parse(file).name;
  const input = path.join(srcDir, file);
  const meta = await sharp(input).metadata();
  const targets = [480, 768, 1200, 1600].filter((w) => w < meta.width);
  if (targets.length === 0 || meta.width < 480) targets.push(meta.width);

  const widths = [];
  for (const width of targets) {
    const out = path.join(outDir, `${name}-${width}.webp`);
    await sharp(input)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 78, effort: 5 })
      .toFile(out);
    widths.push(width);
  }
  manifest[name] = {
    widths,
    width: meta.width,
    height: meta.height,
    ratio: +(meta.width / meta.height).toFixed(4),
  };
  console.log(`${name}: ${widths.join(", ")}`);
}

await fs.mkdir("src/data", { recursive: true });
await fs.writeFile("src/data/imageVariants.json", JSON.stringify(manifest, null, 2));
console.log(`\n${files.length} images optimized.`);
