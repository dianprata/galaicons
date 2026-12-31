import assert from 'node:assert/strict';
import test from 'node:test';
import sharp from 'sharp';
import { getIcon, styles } from '../src/index.mjs';

// Keep the larger original outer radius on the 24-unit grid. Smaller radii
// along internal panel gaps are independent of the overall silhouette.
const frames = [
  // Icon, left, top, right, bottom, outer radius, exposed corners (clockwise).
  ['arrow-up-square', 2.1, 2.1, 21.9, 21.9, 5.9],
  ['minus-square', 2.1, 2.1, 21.9, 21.9, 6.15],
  ['grid', 2.1, 2.1, 10.9, 10.9, 3.775, 'TL'],
  ['artboard', 1.6, 4.1, 22.4, 19.9, 4.9],
  ['elevator', 2, 2, 22, 22, 6.15],
  ['server-rack', 4, 1.25, 20, 22.75, 5.15],
  ['image-collage', 2, 2, 22, 22, 5.4],
  ['floor-plan', 2, 2, 22, 22, 6.15],
  ['cooktop', 2, 2, 22, 22, 6.15],
  ['pill-box', 2, 4, 22, 20, 5.15],
  ['table-add-column', 2.25, 3, 13.625, 21, 4.15],
  ['table-add-row', 3, 2.25, 21, 13.625, 4.15],
  ['handheld-console', 1.5, 4, 22.5, 20, 5.125],
  ['parcel-locker', 2, 2, 22, 22, 4.9],
  ['bond', 2, 2.25, 22, 17.5, 4.9, 'TL TR BL'],
  ['drag-and-drop', 12, 12, 22, 22, 3],
  ['briefcase', 2.1, 5.6, 21.9, 21.4, 5.4],
  ['chart-polar', 1.6, 1.6, 22.4, 22.4, 10.4, 'TL BR'],
  ['chart-polar', 4.1, 4.1, 19.9, 19.9, 7.9, 'TR'],
  ['chart-polar', 5.6, 5.6, 18.4, 18.4, 6.4, 'BL'],
  ['firewall', 2, 11.5, 22, 21.75, 3.15],
  ['decision-tree', 4.1, 6.1, 19.9, 17, 3.15, 'TL TR'],
  ['ambulance', 1.75, 3.25, 13.5, 18.65, 4.272, 'TL TR'],
  ['inhaler', 6.1, 2.1, 13.4, 4, 1.8, 'TL TR'],
  ['dresser', 2, 3, 22, 19, 4.65],
  ['atm', 1.75, 2.25, 22.25, 12.9, 4.315, 'TL TR'],
  ['money-roll', 1.6, 4.1, 22.4, 19.9, 4.9],
  ['budget', 3.1, 3.1, 20.9, 21.9, 5.4, 'BR BL'],
  ['chart-box-plot', 4.85, 6.35, 19.15, 17.65, 2.775],
  ['chart-bar-stacked', 1.85, 5.1, 7.65, 21.9, 2.9],
  ['chart-bar-stacked', 9.1, 2.1, 14.9, 21.9, 2.9],
  ['chart-bar-stacked', 16.35, 8.1, 22.15, 21.9, 2.9],
  ...[
    'credit-card', 'loyalty-card', 'payment-link', 'card-add', 'card-remove', 'card-check',
    'card-decline', 'card-lock', 'card-virtual', 'card-expiry', 'card-back', 'card-settings',
    'card-star', 'card-limit',
  ].map(id => [id, 1.85, 3.1, 22.15, 20.9, 4.9]),
  ['skyscraper', 2, 11, 22, 21, 2, 'TL TR'],
  ['honey-jar', 5.1, 2.1, 18.9, 7.9, 2.9, 'TL TR'],
  ['dumbbell', 4.85, 3.1, 10.9, 20.9, 3.025],
  ['dumbbell', 13.1, 3.1, 19.15, 20.9, 3.025],
  ['hospital', 1.6, 8.1, 22.4, 21.9, 3.45, 'TL TR'],
  ['soccer-field', 1.6, 3.6, 22.4, 20.4, 4.15],
  ['scoreboard', 1.6, 4.1, 22.4, 19.9, 4.15],
  ['lunch-box', 1.6, 4.1, 22.4, 21.9, 4.9],
  ['sofa', 4.1, 3.1, 19.9, 7.825, 4.725, 'TL TR'],
  ['wardrobe', 3.1, 1.85, 20.9, 20.4, 4.65, 'TL TR'],
  ['camp-lantern', 3.6, 16.35, 20.4, 22.15, 2.775, 'BL BR'],
  ['toll-booth', 1.6, 2.1, 15.65, 8.65, 3.15, 'TL TR'],
  ['hearing-aid', 9, 10, 15, 18, 3, 'TL TR'],
];

for (const strokeWidth of [0.5, 1.8, 3]) {
  test(`Outer curves follow the reference radius at stroke width ${strokeWidth}`, async () => {
    const scale = 32;
    const size = 24 * scale;
    for (const [id, left, top, right, bottom, radius, corners = 'TL TR BR BL'] of frames) {
      for (const style of styles) {
        const stroked = style === 'outline' || (style === 'two-tone' && id === 'decision-tree');
        const outer = radius + (stroked ? (strokeWidth - 1.8) / 2 : 0);
        const svg = getIcon(id, style, { size, strokeWidth }).replace('opacity=".4"', 'opacity="1"');
        const alpha = await sharp(Buffer.from(svg)).ensureAlpha().extractChannel('alpha').raw().toBuffer();
        for (const corner of corners.split(' ')) {
          const dx = corner[1] === 'L' ? -1 : 1;
          const dy = corner[0] === 'T' ? -1 : 1;
          const cx = (dx < 0 ? left : right) - dx * radius;
          const cy = (dy < 0 ? top : bottom) - dy * radius;
          // Sample the exposed arc, clear of neighboring strokes at the ends.
          for (const degrees of [15, 30, 45, 60, 75]) {
            const angle = degrees * Math.PI / 180;
            for (const offset of [-.08, .08]) {
              const x = Math.floor((cx + dx * (outer + offset) * Math.cos(angle)) * scale);
              const y = Math.floor((cy + dy * (outer + offset) * Math.sin(angle)) * scale);
              assert.equal(alpha[y * size + x] >= 128, offset < 0, `${id} ${style} ${corner} ${degrees}° at ${outer + offset}`);
            }
          }
        }
      }
    }
  });
}
