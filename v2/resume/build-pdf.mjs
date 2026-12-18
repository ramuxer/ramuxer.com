// Prints resume.html to v2/public/ramamoorthy-kumar-resume.pdf with headless Chrome.
//   node v2/resume/build-pdf.mjs
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const dir = path.dirname(fileURLToPath(import.meta.url));
const src = path.join(dir, "resume.html");
const out = path.join(dir, "..", "public", "ramamoorthy-kumar-resume.pdf");
const chrome = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
// Chrome writes to a temp file first (Google Drive folders can be slow to accept direct writes)
const tmp = path.join(fs.mkdtempSync(path.join(os.tmpdir(), "rk-resume-")), "resume.pdf");
const profile = fs.mkdtempSync(path.join(os.tmpdir(), "rk-chrome-"));
execFileSync(chrome, [
  "--headless=new", "--disable-gpu", "--no-first-run", `--user-data-dir=${profile}`,
  "--no-pdf-header-footer", "--virtual-time-budget=8000", "--run-all-compositor-stages-before-draw",
  `--print-to-pdf=${tmp}`, pathToFileURL(src).href,
], { stdio: "pipe", timeout: 90_000 });
fs.copyFileSync(tmp, out);
console.log(`wrote ${out} (${(fs.statSync(out).size / 1024).toFixed(0)} KB)`);
