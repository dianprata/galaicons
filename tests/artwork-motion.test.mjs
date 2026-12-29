import assert from 'node:assert/strict';
import test from 'node:test';
import { getIcon } from '../src/index.mjs';

const root = { hasAttribute: (name) => name === 'data-keyboard' && root.keyboard };
const reduced = { matches: false };
globalThis.document = { documentElement: root };
globalThis.matchMedia = () => reduced;
globalThis.getComputedStyle = (node) => node === root
  ? { getPropertyValue: () => '.2s' }
  : node.frame;
const { renderArtwork } = await import('../src/scripts/motion.ts');
delete globalThis.document;
delete globalThis.matchMedia;
test.after(() => { delete globalThis.getComputedStyle; });
test.afterEach(() => {
  root.keyboard = false;
  reduced.matches = false;
});

const [outline, solid, tone] = ['outline', 'solid', 'two-tone'].map(
  (style) => getIcon('heart', style, { opacity: .5 }),
);

function canvas() {
  function drawing(svg) {
    return {
      svg, frame: { opacity: '0.5', transform: 'none', filter: 'none' },
      cloneNode() { return drawing(svg); },
      isEqualNode(other) { return other.svg === svg; },
      setAttribute(name, value) { this[name] = value; },
      removeAttribute(name) { delete this[name]; },
      animate(frames, options) {
        this.motion = { frames, options };
        return this.motion;
      },
      remove() { target.children = target.children.filter((child) => child !== this); },
    };
  }
  const target = {
    children: [],
    get firstElementChild() { return this.children[0]; },
    set innerHTML(svg) { this.children = [drawing(svg)]; },
    append(child) { this.children.push(child); },
  };
  return target;
}

test('Style changes expose the new SVG immediately and fade to its own opacity', () => {
  const target = canvas();
  renderArtwork(target, outline, false);
  renderArtwork(target, solid, true);
  const [current, old] = target.children;
  assert.equal(current.svg, solid);
  assert.equal(current['aria-hidden'], undefined);
  assert.equal(old['aria-hidden'], 'true');
  assert.equal(old.motion.options.duration, 200);
  assert.deepEqual(current.motion.frames.map((f) => [f.offset, Number(f.opacity)]), [[0, 0]]);
  assert.equal(old.motion.frames[0].opacity, '0.5');
  old.motion.onfinish();
  assert.deepEqual(target.children, [current]);
});

test('Quick reversals resume the visible drawing and late cleanup never drops the selected style', () => {
  const target = canvas();
  renderArtwork(target, outline, false);
  renderArtwork(target, solid, true);
  const [entering, leaving] = target.children;
  entering.frame.opacity = '0.2';
  leaving.frame.opacity = '0.3';
  renderArtwork(target, outline, true);
  leaving.motion.onfinish();
  assert.deepEqual(target.children.map((c) => c.svg), [outline, solid]);
  assert.deepEqual(target.children.map((c) => c.motion.frames[0].opacity), ['0.3', '0.2']);
  renderArtwork(target, tone, true);
  const [current, ...exits] = target.children;
  assert.equal(exits.length, 2);
  assert.equal(current.svg, tone);
  for (const layer of exits) layer.motion.oncancel();
  assert.deepEqual(target.children, [current]);
});

test('Initial paint, settings, keyboard and reduced motion skip the transition', () => {
  const target = canvas();
  for (const [svg, switching, keyboard, reduce] of [
    [solid, true, false, false], [outline, false, false, false],
    [tone, true, true, false], [solid, true, false, true],
  ]) {
    root.keyboard = keyboard;
    reduced.matches = reduce;
    renderArtwork(target, svg, switching);
    assert.equal(target.children.length, 1);
    assert.equal(target.firstElementChild.svg, svg);
    assert.equal(target.firstElementChild.motion, undefined);
  }
});
