const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

const context = { window: {} };
vm.runInNewContext(fs.readFileSync("data.js", "utf8"), context);
const pages = context.window.MODUL_DATA.pages.filter(page => page.templat === "evaluasi");

assert.equal(pages.length, 8, "all eight evaluation pages are present");
assert.ok(pages.every(page => Array.isArray(page.layers) && page.layers.length > 0),
  "each evaluation page declares its ordered shared and unique layers");
assert.ok(fs.existsSync("assets/components/evaluasi/page_evaluasi.svg"),
  "the shared evaluation page component exists");

for (const page of pages) {
  assert.equal(page.layers.length, 8, `${page.judul} keeps its eight painted layers`);
  assert.ok(page.layers.every((layer, index) => layer.includes(index % 2 ? "content_" : "page_evaluasi")),
    `${page.judul} interleaves shared and content layers in paint order`);
  assert.equal(new Set(page.layers).size, 8, `${page.judul} layers are unique`);
  for (const layer of page.layers) {
    assert.ok(fs.existsSync(layer), `${page.judul} layer exists: ${layer}`);
  }
}

const sharedLayers = [
  "page_evaluasi.svg",
  "page_evaluasi_02.svg",
  "page_evaluasi_03.svg",
  "page_evaluasi_04.svg",
].map(name => `assets/components/evaluasi/${name}`);

for (const page of pages) {
  assert.equal(JSON.stringify(page.layers.filter(layer => layer.includes("page_evaluasi"))), JSON.stringify(sharedLayers),
    `${page.judul} uses the shared layers in paint order`);
  assert.ok(page.layers.every(layer => fs.statSync(layer).size > 0),
    `${page.judul} layers are non-empty`);
}

const sharedQuestionLayers = {
  48: "assets/components/evaluasi/content_48_01.svg",
};
for (const page of pages) {
  const expected = sharedQuestionLayers[page.id] || "assets/components/evaluasi/content_49_01.svg";
  assert.equal(page.layers[1], expected,
    `${page.judul} uses the correct question layer`);
}
