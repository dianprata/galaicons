import { c, r, layeredIcon } from '../draw.mjs';
import { arrow, sign } from './controls-parts.mjs';
import { diagonal, dots, h, v } from './studio-common.mjs';

const nav = (id, terms, ...parts) => layeredIcon(id, 'navigation', terms, ...parts);
const crumbs = c(4, 12, 1.75) + r(14, 9, 7.5, 6, 2.25);
const panel = r(3, 3, 18, 18, 4.5);
const page = r(2, 2, 20, 20, 5.5);
const bar = 'M3 14H21V16.5a4.5 4.5 0 0 1-4.5 4.5h-9A4.5 4.5 0 0 1 3 16.5Z';
const rail = 'M10 3V21H7.5A4.5 4.5 0 0 1 3 16.5V7.5A4.5 4.5 0 0 1 7.5 3Z';
const tabs = dots([[7, 17.5], [12, 17.5], [17, 17.5]], 1);
const links = dots([[6.5, 7], [6.5, 12], [6.5, 17]], 1);
const refresh = 'M7 10.5C2 15.5 5.5 21.5 12 21.5S22 15.5 17 10.5M17 15V10.5H21';
const [pull, pullFill] = sign(arrow, 12, 6.75, .84, 90);
const grip = c(7, 7, 3.75);
const target = 'M12.9 15A2.1 2.1 0 0 1 15 12.9M19 12.9A2.1 2.1 0 0 1 21.1 15M21.1 19A2.1 2.1 0 0 1 19 21.1M15 21.1A2.1 2.1 0 0 1 12.9 19';
const elbow = 'M7 10.75V15Q7 17 9 17H13';
const thumb = r(6, 9, 8, 6, 3);
const vertical = r(9, 10, 6, 8, 3);

// Rotate the same gesture about its point of contact. The outline reaches
// the ring centerline. The shaded arrow stops along the 4-unit outer arc.
const swipeHead = 'L11.81 -1.22L9.07 -4.03C7.85 -5.25 9.55 -6.95 10.77 -5.73' +
  'L15.65 -.85Q16.51 0 15.65 .85L10.77 5.73C9.55 6.95 7.85 5.25 9.07 4.03L11.81 1.22';
const swipeLine = 'M3.25 0L14.8 0M9.92 -4.88L14.8 0L9.92 4.88';
const swipeFill = 'M2.6 -1.22' + swipeHead + 'L2.6 1.22C.89 1.22 .89 -1.22 2.6 -1.22Z';
const swipeAccent = 'M3.81 -1.22' + swipeHead + 'L3.81 1.22Q4.2 0 3.81 -1.22Z';
function swipe(id, terms, x, y, angle) {
  const [line, fill] = sign([swipeLine, swipeFill], x, y, 1, angle);
  const [accent] = sign([swipeAccent], x, y, 1, angle);
  const dot = c(x, y, 4);
  return nav('swipe-' + id, terms + ' finger gesture slide jari usap sentuh',
    c(x, y, 3.25) + line, [dot, fill], { light: dot, dark: accent });
}
const finger = 'M8.25 14V7.5a1.875 1.875 0 0 1 3.75 0V11L17.25 12Q20 12.5 19.5 15.5L19 18.5Q18.5 21.5 15.5 21.5H11Q9 21.5 7.5 19.75L4 15.5C2 13 4.5 11 6.5 12.5Z';
const press = 'M5 8.5a5.25 5.25 0 1 1 10.35-1.25';
// Two concentric waves, centered on the fingertip at x = 10.125.
const ripple = 'M5 7.75A5.125 5.125 0 0 1 15.25 7.75';
const rippleFill = 'M4 7.75A6.125 6.125 0 0 1 16.25 7.75a1 1 0 0 1-2 0A4.125 4.125 0 0 0 6 7.75a1 1 0 0 1-2 0Z';
const pulse = 'M1.5 7.75A8.625 8.625 0 0 1 3.696 2M16.554 2A8.625 8.625 0 0 1 18.75 7.75';
const pulseFill = 'M.5 7.75A9.625 9.625 0 0 1 2.951 1.333a1 1 0 0 1 1.49 1.334A7.625 7.625 0 0 0 2.5 7.75a1 1 0 0 1-2 0Z' +
  'M19.75 7.75A9.625 9.625 0 0 0 17.299 1.333a1 1 0 0 0-1.49 1.334A7.625 7.625 0 0 1 17.75 7.75a1 1 0 0 0 2 0Z';
const arc = 'M4 8.5a6.25 6.25 0 1 1 12.3-1.25a1 1 0 0 1-2 0a4.25 4.25 0 1 0-8.3 1a1 1 0 0 1-2 .25Z';
const time = c(17.75, 6, 4);
const hands = 'M17.75 4.5V6L19.25 7';
const pinch = c(9.5, 14.5, 2.5) + c(14.5, 9.5, 2.5);
const spread = 'M21 7V3H17M21 3L18.25 5.75M3 17V21H7M3 21L5.75 18.25';

export default [
  nav('breadcrumbs', 'jejak navigasi hierarchy trail path links folder halaman tautan jalur',
    crumbs + 'M8.5 9L11 12L8.5 15', [c(4, 12, 2.5), r(13.5, 8, 9, 8, 2.75),
      diagonal(8.5, 9, 11, 12, 1), diagonal(11, 12, 8.5, 15, 1)],
    { light: crumbs, darkStroke: 'M8.5 9L11 12L8.5 15' }),
  nav('navigation-bar', 'bilah navigasi bawah bottom tab toolbar menu seluler',
    panel + 'M3 14H21', page + h(3, 14, 18, 1.5) + tabs,
    { light: panel, dark: bar + tabs }, tabs),
  nav('menu-open', 'menu terbuka expanded drawer hamburger sidebar buka panel',
    'M3 5H21M3 12H12M3 19H21M20 9L17 12L20 15',
    [h(2, 5, 20), h(2, 12, 11), h(2, 19, 20), diagonal(20, 9, 17, 12), diagonal(20, 15, 17, 12)],
    { lightStroke: 'M3 5H21M3 12H12M3 19H21', darkStroke: 'M20 9L17 12L20 15' }),
  nav('navigation-rail', 'bilah navigasi vertikal sidebar side menu samping panel',
    panel + 'M10 3V21', page + v(10, 3, 18, 1.5) + links, { light: panel, dark: rail + links }, links),
  nav('pull-to-refresh', 'tarik untuk memuat ulang gesture reload update segarkan perbarui',
    pull + refresh,
    [pullFill, 'M6.3 9.75a1.05 1.05 0 0 1 1.4 1.5C3.75 15.25 6 20.75 12 20.75S20.25 15.25 18 13.1V15a1 1 0 0 1-2 0V10.5Q16 9.5 17 9.5H21a1 1 0 0 1 0 2H19.5C23 17 19 22.75 12 22.75S.75 15.5 6.3 9.75Z'],
    { lightStroke: refresh, darkStroke: pull }),
  nav('drag-and-drop', 'seret dan lepas move reposition pindah geser tarik',
    grip + elbow + target, [c(7, 7, 4.75), 'M6 9H8V15Q8 16 9 16H13V18H9Q6 18 6 15Z',
      r(12, 12, 10, 10, 3) + r(14, 14, 6, 6, 1.5)],
    { lightStroke: target + elbow, dark: grip }),
  nav('scrollbar-horizontal', 'bilah gulir mendatar scroll bar horizontal geser',
    thumb + 'M2 12H6M14 12H22', [h(1.5, 12, 21, 2.5), r(5, 8, 10, 8, 4)],
    { light: h(1.5, 12, 21, 2.5), dark: thumb }),
  nav('scrollbar-vertical', 'bilah gulir tegak scroll bar vertical geser',
    vertical + 'M12 2V10M12 18V22', [v(12, 1.5, 21, 2.5), r(8, 9, 8, 10, 4)],
    { light: v(12, 1.5, 21, 2.5), dark: vertical }),
  swipe('left', 'geser ke kiri previous sebelumnya', 18, 12, 180),
  swipe('right', 'geser ke kanan next berikutnya', 6, 12, 0),
  swipe('up', 'geser ke atas naik', 12, 18, 270),
  swipe('down', 'geser ke bawah turun', 12, 6, 90),
  nav('tap', 'ketuk sekali touch click finger hand gesture sentuh jari tangan tekan',
    finger + press, [finger, arc], { lightStroke: press, dark: finger }),
  nav('double-tap', 'ketuk dua kali double click touch gesture sentuh jari tekan',
    finger + ripple + pulse, [finger, rippleFill, pulseFill], { light: [rippleFill, pulseFill], dark: finger }),
  nav('tap-and-hold', 'ketuk dan tahan long press touch gesture tekan lama sentuh',
    finger + time + hands, [finger, c(17.75, 6, 4.5) + 'M17 4.5a.75 .75 0 0 1 1.5 0V5.6L19.65 6.4a.8 .8 0 0 1-.9 1.3L17 6.5Z'],
    { light: finger, darkStroke: time + hands }),
  nav('pinch-zoom', 'cubit untuk memperbesar expand gesture fingers scale jari perbesar layar',
    pinch + spread, [c(9.5, 14.5, 3.125), c(14.5, 9.5, 3.125), h(16, 3, 6, 2), v(21, 2, 6, 2),
      diagonal(21, 3, 18.25, 5.75, 1), v(3, 16, 6, 2), h(2, 21, 6, 2), diagonal(3, 21, 5.75, 18.25, 1)],
    { light: pinch, darkStroke: spread }),
];
