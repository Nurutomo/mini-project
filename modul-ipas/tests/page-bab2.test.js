const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

const context = { window: {} };
vm.runInNewContext(fs.readFileSync("data.js", "utf8"), context);
const bab2Pages = context.window.MODUL_DATA.pages.filter(page => page.id >= 12 && page.id <= 17);

assert.equal(bab2Pages.length, 6, "all six Chapter 2 pages are present");
assert.ok(bab2Pages.every(page => Array.isArray(page.layers) && page.layers.length === 3),
  "each Chapter 2 page declares exactly 3 ordered layers");

const expectedShared = [
  "assets/components/bab2/page_bab2_base.svg",
  "assets/components/bab2/page_bab2_overlay.svg"
];

for (const page of bab2Pages) {
  assert.equal(page.layers[0], expectedShared[0], `${page.judul} uses shared base layer first`);
  assert.equal(page.layers[2], expectedShared[1], `${page.judul} uses shared overlay layer last`);
  assert.equal(page.layers[1], `assets/components/bab2/content_${page.id}.svg`,
    `${page.judul} uses its dedicated content layer`);

  for (const layer of page.layers) {
    assert.ok(fs.existsSync(layer), `${page.judul} layer exists: ${layer}`);
    assert.ok(fs.statSync(layer).size > 0, `${page.judul} layer is not empty: ${layer}`);
  }
}

console.log("Chapter 2 layer tests passed successfully!");
