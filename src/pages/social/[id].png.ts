import type { APIRoute } from 'astro';
import { readFileSync } from 'node:fs';
import { create } from 'fontkitten';
import sharp from 'sharp';
import hero from '../../assets/hero.svg?raw';
import mark from '../../assets/mark.svg?raw';
import { categories, getIcon, icons } from '../../index.mjs';
import { iconName } from '../../lib/icon-name.mjs';
import { stylesFor, variants } from '../../lib/styles.mjs';

export function getStaticPaths() {
  return icons.map(({ id, group }) => ({ params: { id }, props: { category: categories[group][0] } }));
}

// Draw the same Bricolage outlines on developers' machines and on a fontless build host.
const display = create(readFileSync('public/fonts/bricolage.woff2'));
if (display.isCollection) throw new Error('Expected the Bricolage display font');
const font = display;
const ink = '#152b25';
const line = '#102d26';

function lettering(text: string, x: number, baseline: number, size: number, width: number, center = false) {
  const glyphs = font.glyphsForString(text);
  const tracking = font.unitsPerEm * (size > 40 ? .045 : .022);
  let pen = 0;
  const paths = glyphs.map((glyph) => {
    const d = glyph.path.toSVG();
    const path = d ? `<path transform="translate(${pen} 0)" d="${d}"/>` : '';
    pen += glyph.advanceWidth - tracking;
    return path;
  });
  const advance = pen + tracking;
  const scale = Math.min(size / font.unitsPerEm, width / advance);
  const left = center ? x - scale * advance / 2 : x;
  // When a long name shrinks, keep its capital letters vertically centered.
  const y = baseline - (size / font.unitsPerEm - scale) * font.capHeight / 2;
  return `<g transform="translate(${left} ${y}) scale(${scale} ${-scale})">${paths.join('')}</g>`;
}

const paper = ['#fff', '#ffde71', '#c2b3ff'];
const backdrop = `
  <defs>
    <pattern id="dots" width="24" height="24" patternUnits="userSpaceOnUse">
      <circle cx="12" cy="12" r="1.55" fill="#bce9d6"/>
    </pattern>
  </defs>
  <rect width="1200" height="630" fill="#dff8eb"/>
  <rect width="1200" height="630" fill="url(#dots)"/>
  <svg x="65" y="51" width="64" height="64">${mark}</svg>
  ${lettering('galaicons', 137, 99, 49, 242)}
  <circle cx="373" cy="84" r="5" fill="#69ab94"/>
  <svg x="782" y="27" width="366" height="266">${hero}</svg>
`;

function sample(id: string, style: keyof typeof variants, index: number) {
  const icon = getIcon(id, style, { size: 162, color: ink });
  return `<g transform="translate(${239 + 361 * index} 306)">
    <g stroke="${line}" stroke-width="5">
      <rect x="-155" y="9" width="322" height="253" rx="42" fill="${line}"/>
      <rect x="-161" width="322" height="253" rx="42" fill="${paper[index]}"/>
    </g>
    <g transform="translate(-81 22)">${icon}</g>
    ${lettering(variants[style], 0, 222, 35, 240, true)}
  </g>`;
}

export const GET: APIRoute = async ({ params, props }) => {
  const id = params.id!;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" fill="${ink}">
    ${backdrop}
    <g fill="#00764f">${lettering(props.category, 401, 96, 34, 346)}</g>
    ${lettering(iconName(id), 68, 234, 119, 694)}
    ${stylesFor('all').map((style, i) => sample(id, style, i)).join('')}
  </svg>`;
  const png = await sharp(Buffer.from(svg)).removeAlpha().png().toBuffer();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
