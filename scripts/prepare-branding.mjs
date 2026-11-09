import sharp from "sharp";
import { readFile, writeFile } from "node:fs/promises";

const logo = "branding/gelsons-power-logo-master.png";
const icon = "branding/gelsons-power-icon-master.png";
await sharp(logo)
  .resize({ width: 1000 })
  .png()
  .toFile("public/images/gelsons-power-logo.png");
await sharp(logo)
  .resize({ width: 1000 })
  .webp({ quality: 92 })
  .toFile("public/images/gelsons-power-logo@2x.webp");
await sharp(logo)
  .resize({ width: 500 })
  .webp({ quality: 92 })
  .toFile("public/images/gelsons-power-logo.webp");
for (const [size, file] of [
  [32, "favicon-32.png"],
  [192, "favicon-192.png"],
  [180, "apple-touch-icon.png"],
]) {
  await sharp(icon)
    .resize(size, size)
    .png()
    .toFile("public/" + file);
}
const logoData = (
  await readFile("public/images/gelsons-power-logo.png")
).toString("base64");
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630"><rect width="1200" height="630" fill="#fff"/><rect x="1068" width="132" height="630" fill="#f4f3ed"/><image href="data:image/png;base64,${logoData}" x="70" y="40" width="410" height="165"/><path d="M75 245h970" stroke="#dddfd8"/><text x="72" y="355" font-family="Arial,sans-serif" font-weight="700" font-size="83" fill="#073576">Power on.</text><text x="72" y="450" font-family="Arial,sans-serif" font-weight="700" font-size="83" fill="#bd0320">Business on.</text><text x="78" y="550" font-family="Arial,sans-serif" font-size="23" fill="#525c63">UPS · Batteries · Voltage protection · Ahmedabad</text></svg>`;
await writeFile("public/og-image.svg", svg);
await sharp(Buffer.from(svg)).png().toFile("public/og-image.png");
console.log(
  "Prepared responsive logo images, favicons, touch icon and social sharing image.",
);
