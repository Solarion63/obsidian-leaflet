const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const ts = require('typescript');
const core = require('@fortawesome/fontawesome-svg-core');
const { fas } = require('@fortawesome/free-solid-svg-icons');
core.library.add(fas);
const warnings = [];
const context = { exports: {}, require, console: { warn: (...args) => warnings.push(args) } };
vm.runInNewContext(ts.transpileModule(fs.readFileSync('src/utils/marker-icon-fallback.ts','utf8'), { compilerOptions: { target: ts.ScriptTarget.ES2020, module: ts.ModuleKind.CommonJS } }).outputText, context);
const { resolveMarkerIcon } = context.exports;
test('MERP marker glyphs resolve and render with bundled Font Awesome', () => {
  for (const name of ['home','chess-rook','landmark','map-signs','mountain','map-marker']) {
    const d = resolveMarkerIcon(name,'valid');
    assert.equal(d.iconName,name);
    assert.ok(core.icon(d).html[0]);
  }
  assert.equal(warnings.length,0);
});
test('unknown glyph renders fallback and warns once', () => {
  for (let i=0;i<2;i++) assert.ok(core.icon(resolveMarkerIcon('not-a-real-glyph','bad')).html[0].includes('data-icon="map-marker"'));
  assert.equal(warnings.length,1);
});
test('invalid default and missing glyph also render fallback', () => {
  for (const name of [undefined,null,'',42]) assert.equal(resolveMarkerIcon(name,'default').iconName,'map-marker');
  assert.equal(warnings.length,5);
});
