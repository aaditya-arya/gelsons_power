import { readFile, writeFile, mkdir } from "node:fs/promises";
import sharp from "sharp";
const input = JSON.parse(await readFile(".sites-runtime/official/clients-import.json", "utf8"));
await mkdir("public/images/clients", { recursive: true });
const clients = [];
const provenance = JSON.parse(await readFile("asset-sources.json", "utf8"));
for (const client of input.clients) {
  const output = "public" + client.src;
  // Do not enlarge low-resolution logos or invent details. Keep the native mark.
  const info = await sharp(client.input).resize({ width: 500, height: 300, fit: "inside", withoutEnlargement: true }).webp({ quality: 93 }).toFile(output);
  const { input: originalInput, ...data } = client;
  clients.push({ ...data, width: info.width, height: info.height });
  const file = client.src.replace("/images/", "");
  if (!provenance.some((p) => p.file === file)) provenance.push({ file, source: client.assetSource, context: "Client relationship listed at https://gelsonspower.com/our-clients; original logo: " + client.source });
}
await writeFile("lib/official-clients.json", JSON.stringify({ sectors: input.sectors, clients }, null, 2) + "\n");
await writeFile("asset-sources.json", JSON.stringify(provenance, null, 2) + "\n");
console.log(`Saved ${clients.length} local client logos and their provenance.`);
