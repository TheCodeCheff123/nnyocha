// Minimal static file server for previewing ./out (mimics a static host).
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { join, extname, normalize } from "node:path";
const root = join(process.cwd(), "out");
const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".txt": "text/plain", ".xml": "application/xml", ".webmanifest": "application/manifest+json", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".ico": "image/x-icon", ".svg": "image/svg+xml", ".woff2": "font/woff2" };
createServer(async (req, res) => {
  let p = normalize(decodeURIComponent(new URL(req.url, "http://x").pathname)).replace(/^(\.\.[/\\])+/, "");
  let file = join(root, p);
  try { if ((await stat(file)).isDirectory()) file = join(file, "index.html"); }
  catch { file = join(root, "404.html"); res.statusCode = 404; }
  try { res.setHeader("Content-Type", types[extname(file)] ?? "application/octet-stream"); res.end(await readFile(file)); }
  catch { res.statusCode = 404; res.end("Not found"); }
}).listen(Number(process.env.PORT) || 3200, () => console.log(`Serving out/ on http://localhost:${Number(process.env.PORT) || 3200}`));
