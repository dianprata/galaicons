import test from 'node:test';
import assert from 'node:assert/strict';
import { getIcon, names, styles, strokeRange } from '../src/index.mjs';
import { formats, iconCode } from '../src/lib/icon-code.mjs';

const options = { size: 48, color: '#047c54', strokeWidth: 2.3, opacity: 0.7 };

test('Every variant keeps its original SVG by default and accepts a custom opacity', () => {
  for (const name of names) {
    for (const style of styles) {
      const original = getIcon(name, style);
      assert.equal(original, getIcon(name, style, { strokeWidth: 1.8, opacity: 1 }));
      assert.doesNotMatch(original, /^<svg [^>]* opacity=/);
      const svg = getIcon(name, style, options);
      assert.match(svg, /^<svg [^>]+width="48" height="48" [^>]+opacity="0.7">/);
      assert.match(svg, /="#047c54"/);
      assert.doesNotMatch(svg, /currentColor/);
      if (style === 'solid' || (style === 'two-tone' && !original.includes('stroke='))) {
        assert.doesNotMatch(svg, /stroke/);
        assert.equal(svg, getIcon(name, style, { ...options, strokeWidth: strokeRange.min }));
      } else {
        assert.match(svg, /stroke-width="2.3"/);
      }
      if (style === 'two-tone') assert.match(svg, /<g opacity="\.4">/);
      for (const format of Object.keys(formats)) {
        const result = iconCode(name, style, options, format);
        assert.equal(result.svg, svg);
        if (format === 'astro') {
          assert.match(result.code, /width: "48",\s*height: "48"/);
          assert.match(result.code, /opacity: "0\.7",\s*\.\.\.Astro\.props/);
        } else {
          assert.match(result.code, /opacity="0\.7"/);
          assert.match(result.code, /width="48" height="48"/);
        }
        assert.match(result.code, /="#047c54"/);
        if (format === 'svg') assert.equal(result.code, svg);
        if (format === 'jsx')
          assert.match(result.code, /^export default function [A-Z][A-Za-z0-9]*Icon\(props\)/);
      }
    }
  }
});

test('Zero opacity, minimum and maximum weights remain explicit values', () => {
  for (const strokeWidth of [0.5, 3]) {
    const svg = getIcon('heart', 'outline', { strokeWidth, opacity: 0 });
    assert.ok(svg.includes('stroke-width="' + strokeWidth + '"'));
    assert.match(svg, / opacity="0">/);
  }
});

test('Invalid customization and code formats are rejected before export', () => {
  const invalid = [null, false, NaN, Infinity, '1', '1" onload="x'];
  for (const strokeWidth of [...invalid, 0.49, 3.01]) {
    assert.throws(() => getIcon('heart', 'outline', { strokeWidth }), RangeError);
  }
  for (const opacity of [...invalid, -0.01, 1.01]) {
    assert.throws(() => getIcon('heart', 'solid', { opacity }), RangeError);
  }
  assert.throws(() => iconCode('heart', 'outline', options, 'unknown'), RangeError);
  assert.throws(() => iconCode('heart', 'outline', { color: '" onload="x' }, 'html'), RangeError);
});

test('Code uses native SVG attributes except for JSX and respects each component syntax', () => {
  const render = (format) => iconCode('cloud-sun', 'two-tone', options, format).code;
  const jsx = render('jsx');
  assert.match(jsx, /^export default function CloudSunIcon\(props\)/);
  assert.match(jsx, /\{\.\.\.props\}>/);
  for (const attr of ['fillRule', 'strokeWidth', 'strokeLinecap', 'strokeLinejoin']) {
    assert.ok(jsx.includes(attr + '='), attr);
  }
  assert.match(jsx, /<g opacity="\.4">\s+<path .*\s+<\/g>/);
  assert.doesNotMatch(jsx, /(?:fill|stroke)-/);
  assert.match(render('vue'), /^<template>\s*<svg [\s\S]*<\/svg>\s*<\/template>$/);
  assert.match(render('astro'), /^---\n[\s\S]*?\n---\s*<svg \{\.\.\.attrs\}>/);
  assert.match(render('astro'), /viewBox: "0 0 24 24"/);
  assert.match(render('html'), /^<svg role="img" aria-label="cloud sun"/);
  for (const type of ['svg', 'vue', 'astro', 'html']) {
    assert.match(render(type), /stroke-width="2.3"/);
    assert.match(render(type), /<g opacity="\.4">/);
  }
});
