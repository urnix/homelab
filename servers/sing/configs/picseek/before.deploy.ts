// @ts-nocheck
import { join } from "jsr:@std/path";

const SOURCE = "/root/picseek";
const DEST = join(Deno.cwd(), "stacks", "picseek", "app");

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
console.log(`Copied ${SOURCE} -> stacks/picseek/app/`);

const envSrc = join(SOURCE, ".env");
const envDest = join(Deno.cwd(), "stacks", "picseek", ".env");
await Deno.copyFile(envSrc, envDest);
console.log(`Copied .env -> stacks/picseek/.env`);

const sessionSrc = join(SOURCE, "artifacts", "session.txt");
const sessionDest = join(Deno.cwd(), "configs", "picseek", "session.txt");
await Deno.copyFile(sessionSrc, sessionDest);
console.log(`Copied session.txt -> configs/picseek/session.txt`);
