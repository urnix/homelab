import * as path from "node:path";

const SOURCE = "/root/telegramimagesearch";
const DEST = path.join(Deno.cwd(), "stacks", "telegramimagesearch", "app");

const IGNORE = new Set([
  "node_modules",
  "images",
  ".git",
  ".env",
  "session.txt",
]);

async function copyDir(src: string, dest: string): Promise<void> {
  await Deno.mkdir(dest, { recursive: true });
  for await (const entry of Deno.readDir(src)) {
    if (IGNORE.has(entry.name) || entry.name.startsWith("dump_")) continue;
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory) {
      await copyDir(srcPath, destPath);
    } else {
      await Deno.copyFile(srcPath, destPath);
    }
  }
}

await copyDir(SOURCE, DEST);
console.log(`Copied ${SOURCE} -> stacks/telegramimagesearch/app/`);
