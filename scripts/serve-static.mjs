// Local QA server for the exported files and the exact Render redirect rules.
// Render itself serves out/ from its CDN; it does not run this server.
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { resolve, sep, extname } from "node:path";
import redirects from "../lib/legacy-redirects.json" with { type: "json" };

const root = resolve("out");
const port = Number(process.argv[2] || 5181);
const mime = {
  ".html": "text/html; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json",
  ".xml": "application/xml; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
};
await stat(resolve(root, "index.html"));
createServer(async (req, res) => {
  try {
    const url = new URL(req.url, `http://127.0.0.1:${port}`);
    const path = decodeURIComponent(url.pathname);
    const redirect = redirects.find((r) => r.source === path);
    if (redirect) {
      res.writeHead(301, { Location: redirect.destination + url.search });
      return res.end();
    }
    let file = resolve(root, "." + path);
    if (!file.startsWith(root + sep) && file !== root) {
      res.writeHead(403);
      return res.end();
    }
    const info = await stat(file).catch(() => null);
    if (info?.isDirectory()) {
      if (!path.endsWith("/")) {
        res.writeHead(301, { Location: path + "/" + url.search });
        return res.end();
      }
      file = resolve(file, "index.html");
    }
    const body = await readFile(file).catch(() => null);
    res.writeHead(body ? 200 : 404, {
      "Content-Type": body
        ? mime[extname(file)] || "application/octet-stream"
        : mime[".html"],
      "Cache-Control": "no-store",
    });
    if (req.method === "HEAD") return res.end();
    res.end(body || (await readFile(resolve(root, "404.html"))));
  } catch {
    res.writeHead(400);
    res.end("Invalid request");
  }
}).listen(port, "127.0.0.1", () => {
  console.log(`Static export: http://127.0.0.1:${port}/`);
});
