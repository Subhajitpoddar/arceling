import { existsSync, readFileSync, readdirSync } from "node:fs";
import path from "node:path";

const root = process.cwd();
const htmlFiles = readdirSync(root).filter((file) => file.endsWith(".html"));
const problems = [];
const allIds = new Map();

for (const file of htmlFiles) {
  const source = readFileSync(path.join(root, file), "utf8");
  const ids = [...source.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]);
  const duplicates = ids.filter((id, index) => ids.indexOf(id) !== index);
  duplicates.forEach((id) => problems.push(`${file}: duplicate id "${id}"`));
  allIds.set(file, new Set(ids));

  const refs = [...source.matchAll(/(?:href|src)="([^"]+)"/g)].map((match) => match[1]);
  for (const ref of refs) {
    if (!ref || ref.startsWith("#") || ref.startsWith("http") || ref.startsWith("mailto:") || ref.startsWith("tel:") || ref.startsWith("data:")) continue;
    const [pathname, hash] = ref.split("#");
    const [filePart] = pathname.split("?");
    if (!filePart) continue;
    const target = path.join(root, decodeURIComponent(filePart));
    if (!existsSync(target)) {
      problems.push(`${file}: missing asset "${ref}"`);
      continue;
    }
    if (hash && filePart.endsWith(".html")) {
      const targetFile = path.basename(filePart);
      if (!allIds.has(targetFile)) {
        const targetSource = readFileSync(target, "utf8");
        allIds.set(targetFile, new Set([...targetSource.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1])));
      }
      if (!allIds.get(targetFile).has(hash)) {
        problems.push(`${file}: missing anchor "${ref}"`);
      }
    }
  }
}

const js = readFileSync(path.join(root, "assets/js/data.js"), "utf8");
for (const match of js.matchAll(/(?:image|src):\s*"([^"]+)"/g)) {
  const ref = match[1];
  if (ref.startsWith("http")) continue;
  if (!existsSync(path.join(root, ref))) problems.push(`data.js: missing image "${ref}"`);
}

if (problems.length) {
  console.log(JSON.stringify({ ok: false, problems }, null, 2));
  process.exitCode = 1;
} else {
  console.log(JSON.stringify({ ok: true, pages: htmlFiles.length, message: "All local links, anchors and image paths resolve." }, null, 2));
}
