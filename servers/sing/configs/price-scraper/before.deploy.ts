// @ts-nocheck
import { join } from "jsr:@std/path";

const SOURCE = "/root/ap2607";
const DEST = join(Deno.cwd(), "stacks", "price-scraper");

const IGNORE = new Set([
  "node_modules",
  "results",
  ".git",
]);

async function copyDir(src: string, dest: string): Promise<void> {
  await Deno.mkdir(dest, { recursive: true });
  for await (const entry of Deno.readDir(src)) {
    if (IGNORE.has(entry.name)) continue;
    const srcPath = join(src, entry.name);
    const destPath = join(dest, entry.name);
    if (entry.isDirectory) {
      await copyDir(srcPath, destPath);
    } else {
      await Deno.copyFile(srcPath, destPath);
    }
  }
}

await copyDir(SOURCE, DEST);
console.log(`Copied ${SOURCE} -> stacks/price-scraper/`);
