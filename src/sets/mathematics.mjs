import { c, layeredIcon } from '../draw.mjs';
import { diagonal, h, v } from './studio-common.mjs';

const math = (id, words, ...art) => layeredIcon(id, 'education', words + ' math matematika', ...art);
const left = 'M12 12C7 4 2.5 7.5 2.5 12S7 20 12 12';
const right = 'M12 12C17 20 21.5 16.5 21.5 12S17 4 12 12';
const top = 'M4 9H20';
const bottom = 'M4 15H20';
const bar = 'M17.25 3L6.75 21';
const wave = y => 'M4 ' + y + 'q4-4 8 0t8 0';
const ribbon = y => 'M3.25 ' + (y - .75) + 'Q8 ' + (y - 5.5) + ' 12.65 ' + (y - 1) +
  'q3 2.9 6.6.1a1.2 1.2 0 0 1 1.5 1.8q-5 4.3-9.5-.15q-3.3-3.15-6.5 0a1.061 1.061 0 0 1-1.5-1.5Z';
const sigma = 'M19 6V4H5L12 12L5 20H19V18';
const sigmaFill = 'M20.5 6a1.5 1.5 0 0 1-3 0V5.5H8.25L14 11Q15 12 14 13L8.25 18.5H17.5V18a1.5 1.5 0 0 1 3 0V20Q20.5 21.5 19 21.5H5Q2 21.5 4 19L10.5 12L4 5Q2 2.5 5 2.5H19Q20.5 2.5 20.5 4Z';
const integral = 'M6 19C7.5 22.5 11 22 11.5 17L12.5 7C13 2 16.5 1.5 18 5';
const integralFill = 'M4.75 19.5a1.35 1.35 0 0 1 2.5-1C8 20.5 9.75 20.25 10 17L11 7C11.75-.25 17.5-.25 19.25 4.5a1.35 1.35 0 0 1-2.5 1C16 3.5 14.25 3.75 14 7L13 17C12.25 24.25 6.5 24.25 4.75 19.5Z';
const one = 'M4 5L7 3V10';
const two = 'M14 15C15 11.5 20.5 12.5 19.5 16Q19.25 17 14 21H20';
const yAxis = 'M9 21V3M6 6L9 3L12 6';
const xAxis = 'M3 15H21M18 12L21 15L18 18';
const angle = 'M4 3.5V18Q4 20 6 20H20.5';
const square = 'M4 13H11V20';
const face = 'M3 17.5L8 7Q8.75 5.5 9.5 7L14.5 17.5Q15.25 19 13.5 19H4Q2.25 19 3 17.5Z';
const side = 'M8.75 6.25L14.5 3.25Q16 2.5 16.75 4L21.25 13Q22 14.5 20.5 15.25L14 18.75';
const stem = 'M11 3L16.5 13.75';
const swing = 'M3.5 12Q3.75 17 9 20M4.5 8L5.25 6.5';
const bob = c(18, 17, 3.5);

export default [
  math('infinity', 'tak hingga infinite unlimited loop tanpa batas selamanya',
    left + right,
    'M12 10C6 1.5 1.25 7 1.25 12S6 22.5 12 14C18 22.5 22.75 17 22.75 12S18 1.5 12 10Z' +
      'M10.5 12C6.5 6.25 3.75 9.75 3.75 12S6.5 17.75 10.5 12ZM13.5 12C17.5 17.75 20.25 14.25 20.25 12S17.5 6.25 13.5 12Z',
    { lightStroke: left, darkStroke: right }),
  math('not-equal', 'tidak sama dengan unequal comparison different inequality beda perbandingan',
    top + bottom + bar, [h(3, 9, 18), h(3, 15, 18), diagonal(17.25, 3, 6.75, 21)],
    { lightStroke: top + bottom, darkStroke: bar }),
  math('approximately-equal', 'hampir sama dengan approximation similar estimate kira kira setara',
    wave(8.5) + wave(15.5), [ribbon(8.5), ribbon(15.5)],
    { lightStroke: wave(15.5), darkStroke: wave(8.5) }),
  math('summation', 'penjumlahan sigma sum total series jumlah deret',
    sigma, sigmaFill, { lightStroke: 'M19 6V4H5M5 20H19V18', darkStroke: 'M5 4L12 12L5 20' }),
  math('integral', 'integral calculus integration curve kalkulus integrasi',
    integral, integralFill, { lightStroke: 'M6 19C7.5 22.5 11 22 11.5 17L12 12', darkStroke: 'M12 12L12.5 7C13 2 16.5 1.5 18 5' }),
  math('fraction', 'pecahan half numerator denominator setengah pembilang penyebut',
    one + 'M4 20L20 4' + two,
    [diagonal(4, 20, 20, 4), 'M3.4 4.1L6.4 2.1Q8 1 8 3V10a1 1 0 0 1-2 0V5L4.6 5.9a1.1 1.1 0 0 1-1.2-1.8Z',
      'M13 14.75C14.5 9.5 22.5 11.5 20.5 16.5Q20 17.75 17 20H20a1 1 0 0 1 0 2H14Q11.75 22 13.5 20L18 16.25C20 14 16 12.5 15 15.25A1.03 1.03 0 0 1 13 14.75Z'],
    { lightStroke: 'M4 20L20 4', darkStroke: one + two }),
  math('coordinate-plane', 'bidang koordinat axes cartesian plot grid graph sumbu grafik kartesius',
    yAxis + xAxis, [v(9, 2, 20), h(2, 15, 20), diagonal(6, 6, 9, 3), diagonal(12, 6, 9, 3),
      diagonal(18, 12, 21, 15), diagonal(18, 18, 21, 15)], { lightStroke: yAxis, darkStroke: xAxis }),
  math('right-angle', 'sudut siku-siku geometry perpendicular 90 degrees tegak lurus geometri derajat',
    angle + square, [v(4, 2, 19), h(3, 20, 19),
      'M4 12H11Q12 12 12 13V20H10V14H4Z'],
    { light: square + 'H4Z', darkStroke: angle }),
  math('triangular-prism', 'prisma segitiga solid geometry 3d volume geometri ruang',
    face + side, [face, 'M10 5.25L15 2.75Q16.5 2 17.25 3.5L22 13Q22.75 14.5 21.25 15.25L16.5 17.75Z'],
    { light: side + 'Z', dark: face }),
  math('pendulum', 'bandul physics swing oscillation weight fisika ayunan gravitasi',
    'M5.5 3H17' + stem + swing + bob,
    [h(4.25, 3, 14), diagonal(11, 3.5, 17, 15, 1.125), c(18, 17, 4.25),
      'M2.5 12a1 1 0 0 1 2 0Q4.75 16.5 9.5 19.1a1 1 0 0 1-1 1.8Q2.75 17.5 2.5 12Z', diagonal(4.5, 8, 5.25, 6.5, 1)],
    { lightStroke: stem + swing, dark: bob, darkStroke: 'M5.5 3H17' }),
];
