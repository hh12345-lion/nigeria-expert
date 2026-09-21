import sharp from "sharp";
import fs from "fs";
import path from "path";

const root = path.resolve(".");
const markPath = path.join(root, "public/brand/logomark.svg");
const markInner = fs
  .readFileSync(markPath, "utf8")
  .replace(/<\?xml[^>]*>/, "")
  .replace(/<svg[^>]*>/, "")
  .replace(/<\/svg>/, "");

function wrapped(size, bg = "#FFF7EF") {
  const padX = size * 0.14;
  const padY = size * 0.12;
  const scaleX = (size * 0.72) / 359;
  const scaleY = (size * 0.76) / 378;
  return Buffer.from(`<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
  <rect width="${size}" height="${size}" fill="${bg}"/>
  <g transform="translate(${padX},${padY}) scale(${scaleX},${scaleY})">${markInner}</g>
</svg>`);
}

async function main() {
  const out = path.join(root, "public");
  const app = path.join(root, "app");
  const jobs = [
    [48, "icon-48.png"],
    [96, "icon-96.png"],
    [192, "icon.png"],
    [180, "apple-touch-icon.png"],
    [512, "icon-512.png"],
  ];
  for (const [size, name] of jobs) {
    const dest = path.join(out, name);
    await sharp(wrapped(size)).png().toFile(dest);
    console.log("wrote", dest);
  }

  const fav32 = await sharp(wrapped(32)).png().toBuffer();
  await sharp(fav32).toFile(path.join(out, "favicon.ico"));
  await sharp(fav32).toFile(path.join(app, "favicon.ico"));
  await sharp(fav32).toFile(path.join(out, "favicon-32.png"));
  console.log("favicon done");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
