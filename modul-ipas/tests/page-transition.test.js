const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

const html = fs.readFileSync("index.html", "utf8");
const script = html.split("<script>").pop().split("</script>")[0];
const render = script.slice(script.indexOf("function R()"), script.indexOf("function B("));
const beforeLoad = render.slice(0, render.indexOf("Promise.all("));
const context = { window: {} };
vm.runInNewContext(fs.readFileSync("data.js", "utf8"), context);
const pages = context.window.MODUL_DATA.pages;
const chapterIndexPages = pages.filter(page => /Daftar bab/.test(page.judul));

assert.ok(!/u\.replaceChildren\(\)/.test(beforeLoad),
  "keep the old page on screen while the next page loads");
const hide = render.indexOf('el.style.display="none"');
const insert = render.indexOf("u.insertBefore(");
assert.ok(hide > -1 && insert > hide,
  "hide previous SVGs before inserting the shown page");
assert.match(render, /u\.insertBefore\(frag,u\.firstChild\)/,
  "the shown page must become the first children of #artwork");
assert.ok(render.indexOf("u.removeChild(el)") > render.indexOf("u.insertBefore("),
  "hidden previous SVGs are removed after the swap");
assert.ok(script.includes("(e.tombol||[]).forEach(function(e){null!=e.href&&r(e.href)})"),
  "reachable pages include every button target");
assert.match(render, /var preloadIds=k\(page\);\s*preloadIds\.forEach/,
  "preload every page reachable from the shown page");
assert.equal(chapterIndexPages.length, 5,
  "all chapter list pages are present");
for (const page of chapterIndexPages) {
  const destinations = page.tombol.map(button => button.href).filter(id => pages.some(candidate => candidate.id === id));
  assert.ok(destinations.length > 0, `chapter list ${page.id} has reachable chapter choices`);
}

console.log("Page transition and preload selection tests passed successfully!");
