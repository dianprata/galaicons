import { c, r } from '../draw.mjs';

// Stems and connectors are round capsules in the filled artwork.
export const h = (x, y, w, weight = 2.5) => r(x, y - weight / 2, w, weight, weight / 2);
export const v = (x, y, height, weight = 2.5) => r(x - weight / 2, y, weight, height, weight / 2);
export const dots = (points, size) => points.map(([x, y]) => c(x, y, size)).join('');
export const diagonal = (x, y, x2, y2, radius = 1.25) => {
  const angle = Math.atan2(y2 - y, x2 - x);
  const dx = Math.round(100 * radius * Math.sin(angle)) / 100;
  const dy = Math.round(100 * radius * Math.cos(angle)) / 100;
  const pt = (x, y) => Math.round(x * 100) / 100 + ' ' + Math.round(y * 100) / 100;
  const arc = 'A' + radius + ' ' + radius + ' 0 0 1 ';
  return (
    'M' +
    pt(x + dx, y - dy) +
    'L' +
    pt(x2 + dx, y2 - dy) +
    arc +
    pt(x2 - dx, y2 + dy) +
    'L' +
    pt(x - dx, y + dy) +
    arc +
    pt(x + dx, y - dy) +
    'Z'
  );
};
export const plus = 'M12 8v8M8 12h8';
export const plusFill = 'M11 9A1 1 0 0 1 13 9V10.28Q13 11 13.72 11H15A1 1 0 0 1 15 13H13.72Q13 13 13 13.72V15A1 1 0 0 1 11 15V13.72Q11 13 10.28 13H9A1 1 0 0 1 9 11H10.28Q11 11 11 10.28Z';
export const tick = 'M8 12L9.97 13.97Q10.75 14.75 11.53 13.97L16 9.5';
export const tickFill =
  'M7.3 12.7A1 1 0 0 1 8.7 11.3L10.01 12.61Q10.75 13.35 11.49 12.61L15.3 8.8A1 1 0 0 1 16.7 10.2L11.87 15.03Q10.75 16.15 9.63 15.03Z';
export const cross = 'M9 9l6 6M9 15l6-6';
export const crossFill =
  'M8.3 9.7A1 1 0 0 1 9.7 8.3L11.22 9.82Q12 10.6 12.78 9.82L14.3 8.3A1 1 0 0 1 15.7 9.7L14.18 11.22Q13.4 12 14.18 12.78L15.7 14.3A1 1 0 0 1 14.3 15.7L12.78 14.18Q12 13.4 11.22 14.18L9.7 15.7A1 1 0 0 1 8.3 14.3L9.82 12.78Q10.6 12 9.82 11.22Z';
export const play = 'M9.5 8.5Q9.5 7.1 10.8 7.8L16.3 11.1Q17.8 12 16.3 12.9L10.8 16.2Q9.5 16.9 9.5 15.5Z';
export const warning = 'M12 8v4.5';
export const warningDot = c(12, 16, 1.25);
export const warningFill = v(12, 7, 6.25, 2.25) + c(12, 16, 1.375);
export const sparkle = (x, y, t) => {
  const k = t / 4;
  return `M${x} ${y - t}q${k} ${3 * k} ${t} ${t}q${-3 * k} ${k} ${-t} ${t}q${-k} ${-3 * k} ${-t} ${-t}q${3 * k} ${-k} ${t} ${-t}Z`;
};
export const angles = 'M9 8.5L6.28 11.22Q5.5 12 6.28 12.78L9 15.5M15 8.5L17.72 11.22Q18.5 12 17.72 12.78L15 15.5';
export const anglesFill =
  'M8.3 7.8A1 1 0 0 1 9.7 9.2L7.68 11.22Q6.9 12 7.68 12.78L9.7 14.8A1 1 0 0 1 8.3 16.2L5.22 13.12Q4.1 12 5.22 10.88ZM15.7 7.8A1 1 0 0 0 14.3 9.2L16.32 11.22Q17.1 12 16.32 12.78L14.3 14.8A1 1 0 0 0 15.7 16.2L18.78 13.12Q19.9 12 18.78 10.88Z';
