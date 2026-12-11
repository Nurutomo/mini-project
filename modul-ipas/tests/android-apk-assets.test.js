const assert = require("node:assert/strict");
const { execFileSync } = require("node:child_process");
const fs = require("node:fs");
const path = require("node:path");

const projectRoot = path.resolve(__dirname, "..");
const apkPath = process.argv[2];

assert.ok(apkPath, "usage: node tests/android-apk-assets.test.js <apk-path>");
assert.ok(fs.existsSync(apkPath), `APK exists: ${apkPath}`);

const entries = new Set(execFileSync("unzip", ["-Z1", apkPath], { encoding: "utf8" }).trim().split("\n"));
const webFiles = ["index.html"];
const dataFile = path.join(projectRoot, "data.js");
if (fs.existsSync(dataFile)) webFiles.push("data.js");

function collectFiles(directory, prefix = "") {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const relativePath = path.posix.join(prefix, entry.name);
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) collectFiles(fullPath, relativePath);
    else webFiles.push(relativePath);
  }
}

collectFiles(path.join(projectRoot, "assets"), "assets");

for (const file of webFiles) {
  assert.ok(entries.has(`assets/${file}`), `APK includes web module file: ${file}`);
}

console.log(`APK asset packaging test passed (${webFiles.length} web files).`);
