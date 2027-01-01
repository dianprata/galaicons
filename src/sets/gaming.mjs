import { c, layeredIcon, r } from '../draw.mjs';
import { panel } from './shared-shapes.mjs';
import { favorite, sign } from './controls-parts.mjs';
import { diagonal, dots, h, v } from './studio-common.mjs';
import electronics from './gaming-devices.mjs';

const controller = (id, words, ...art) => layeredIcon(id, 'devices', 'game gaming video permainan gim ' + words, ...art);
const game = (id, words, ...art) => layeredIcon(id, 'sports', 'gaming game play main permainan gim ' + words, ...art);

// A soft waist between the two handles keeps the controls on one level.
const pad = 'M3.5 8.5Q4.5 4 9 5Q12 5.75 15 5Q19.5 4 20.5 8.5L21.5 15C22.5 21.5 17.5 20 15.5 16.75Q15 16 14 16H10Q9 16 8.5 16.75C6.5 20 1.5 21.5 2.5 15Z';
const padFill = 'M2.5 8.5Q3.5 3 9 4Q12 4.75 15 4Q20.5 3 21.5 8.5L22.5 15C23.5 22 17.5 22 14.5 17H9.5C6.5 22 .5 22 1.5 15Z';
const padCross = 'M7 8.25a.875 .875 0 0 1 1.75 0V9.5H10a.875 .875 0 0 1 0 1.75H8.75V12.5a.875 .875 0 0 1-1.75 0V11.25H5.75a.875 .875 0 0 1 0-1.75H7Z';
const buttons = c(14.625, 11.75, 1.1875) + c(17.25, 9, 1.1875);
const stick = c(9.5, 6.75, 4);
const base = 'M4 15Q12 16 20 15Q21.5 14.75 21.5 16.5V18Q21.5 20.5 19 20.75Q12 21.5 5 20.75Q2.5 20.5 2.5 18V16.5Q2.5 14.75 4 15Z';
const portable = panel(2.4, 4.9, 19.2, 14.2, 4.225);
const rails = 'M8.1875 4.9V19.1M15.8125 4.9V19.1';
const joysticks = c(5.25, 10, 1) + c(18.75, 14, 1);
const left = panel(1.5, 4, 6, 16, 5.125, .875, .875, 5.125);
const right = panel(16.5, 4, 6, 16, .875, 5.125, 5.125, .875);
const arcade = 'M5 6V3.781A1.281 1.281 0 0 1 6.281 2.5H17.719A1.281 1.281 0 0 1 19 3.781V6L17.25 12L19.5 15V20.15A1.35 1.35 0 0 1 18.15 21.5H5.85A1.35 1.35 0 0 1 4.5 20.15V15L6.75 12Z';
const shelf = 'M5 6H19M6.75 12H17.25M4.5 15.5H19.5';
const crt = 'M5 6H19L17.25 12H6.75Z';
const slots = v(12, 17.5, 2, 1.625) + c(9.75, 9, .875) + c(14.25, 9, .875);
const cartridge = 'M4 7L7.5 3.5Q8.5 2.5 10 2.5H17Q20 2.5 20 5.5V18.5Q20 21.5 17 21.5H7Q4 21.5 4 18.5Z';
const label = r(8, 7, 8, 6.5, 1.625);
const notch = 'M9.75 17.375L12 19L14.25 17.375Q15.25 16.625 14 16.625H10Q8.75 16.625 9.75 17.375Z';
const wheel = 'M3 11Q3 3 12 3Q21 3 21 11V13Q21 21 12 21Q3 21 3 13Z';
const spokes = 'M3 10C5 10 6 11 9 11H15C18 11 19 10 21 10M4 16L8 15Q9.5 14.75 10 16.25L11 21M20 16L16 15Q14.5 14.75 14 16.25L13 21';
const grip = 'M2 10Q2 2 12 2Q22 2 22 10V14Q22 22 12 22Q2 22 2 14ZM5 8.5Q12 10.5 19 8.5Q18.25 4.5 12 4.5Q5.75 4.5 5 8.5ZM5.75 16.25Q6.5 18.25 9 18.75L8 15.75ZM18.25 16.25Q17.5 18.25 15 18.75L16 15.75Z';
const dpad = 'M8.5 4Q8.5 2.5 10 2.5H14Q15.5 2.5 15.5 4V8.5H20Q21.5 8.5 21.5 10V14Q21.5 15.5 20 15.5H15.5V20Q15.5 21.5 14 21.5H10Q8.5 21.5 8.5 20V15.5H4Q2.5 15.5 2.5 14V10Q2.5 8.5 4 8.5H8.5Z';
const arrows = [0, 90, 180, 270].map(turn => sign(['M-1.5 -5.5L-.5 -7Q0 -7.75 .5 -7L1.5 -5.5Q2 -4.75 1 -4.75L-1 -4.75Q-2 -4.75 -1.5 -5.5Z'], 12, 12, 1, turn)[0]).join('');

// Small suits and domino pips use fixed ink so their counters stay open.
const card = r(5, 2.75, 14, 18.5, 3);
const ace = sign(favorite, 12, 12, .825)[0];
const indices = dots([[8.25, 6], [15.75, 18]], 1);
const front = r(3, 6.5, 13.5, 14.75, 3.25);
const rear = 'M7.75 3.25Q8.5 2.5 10 2.5H17.5Q21 2.5 21 6V14Q21 16.25 20 17.25';
const back = 'M6.75 4.25Q7 1.5 10 1.5H17.5Q22 1.5 22 6V14Q22 18.5 19 18.5V9.75Q19 4.25 13.25 4.25Z';
const diamond = 'M9 10Q9.75 9 10.5 10L13 13Q13.75 13.875 13 14.75L10.5 17.75Q9.75 18.75 9 17.75L6.5 14.75Q5.75 13.875 6.5 13Z';
const chip = c(12, 12, 9.5);
const hub = c(12, 12, 5.625);
const stripes = [0, 45, 90, 135, 180, 225, 270, 315].map(turn =>
  sign(['M0 -5.625L0 -9.5', 'M-1.125 -6.875L-1.125 -8.75Q0 -9 1.125 -8.75L1.125 -6.875Z'], 12, 12, 1, turn));
const bands = stripes.map(([, fill]) => fill).join('');
const bone = r(6, 2.5, 12, 19, 3.25);
const pips = dots([[9.5, 5.5], [14.5, 5.5], [9.5, 9], [14.5, 9], [10, 15], [14, 18]], 1.125);

// The crossing weapon is interrupted on both sides of the leading blade.
const blade = 'M7 13L15.5 4.5L21 3L19.5 8.5L11 17Z';
const bladeFill = 'M6 12L14.75 3.25L20.875 1.875Q22.625 1.375 22.125 3.125L20.75 9.25L12 18Z';
const guard = 'M4.75 10.75L13.25 19.25M8.75 15.25L3.25 20.75';
const pommel = c(3.5, 20.5, 1.5);
const bladeA = 'M5.125 13.875L14.25 4.75L20.25 2.25L17.75 8.25L8.625 17.375Z';
const bladeB = 'M12 7L9.75 4.75L3.75 2.25L6.25 8.25L8.5 10.5M12 14L15.375 17.375L18.875 13.875L15.5 10.5';
const rearBlade = 'M15.375 17.375L6.25 8.25L3.75 2.25L9.75 4.75L18.875 13.875Z';
const hilts = 'M3.5 12.25L10 18.75M20.5 12.25L14 18.75M6.75 15.5L2.75 19.5M17.25 15.5L21.25 19.5';
const bottle = 'M9.5 6V8.25A6.75 6.75 0 1 0 14.5 8.25V6Z';
const cap = r(8, 2.5, 8, 3.5, 1.125);
const wave = 'M5.25 14Q8.5 12 12 14Q15.5 16 18.75 14';
const chest = 'M2.75 10V9Q2.75 4 7.75 4H16.25Q21.25 4 21.25 9V17Q21.25 20 18.25 20H5.75Q2.75 20 2.75 17Z';
const lid = 'M2.75 11V9Q2.75 4 7.75 4H16.25Q21.25 4 21.25 9V11Z';
const latch = r(9, 9, 6, 5.75, 1.875);
const stone = 'M3.4 8.5L6.55 4.65Q7.3 3.65 8.55 3.65H15.45Q16.7 3.65 17.45 4.65L20.6 8.5Q21.6 9.75 20.6 11L13 19.75Q12 21 11 19.75L3.4 11Q2.4 9.75 3.4 8.5Z';
const stoneFill = 'M2.75 8L5.9 4.05Q6.9 2.75 8.55 2.75H15.45Q17.1 2.75 18.1 4.05L21.25 8Q22.75 9.75 21.25 11.5L13.65 20.35Q12 22.15 10.35 20.35L2.75 11.5Q1.25 9.75 2.75 8Z';
const facets = 'M2.9 9.75H21.1M12 3.65L8 9.75L12 20.375L16 9.75Z';
const jewel = 'M2 8.75L5.9 4.05Q6.9 2.75 8.55 2.75H10.5L7 8.75ZM22 8.75L18.1 4.05Q17.1 2.75 15.45 2.75H13.5L17 8.75ZM9.25 8.75L12 4L14.75 8.75Z' +
  'M2 10.75H7L10.15 20.25ZM22 10.75H17L13.85 20.25ZM9.25 10.75H14.75L12.6 20.25Q12 22.25 11.4 20.25Z';
const aim = 'M12 2.5V7M12 17V21.5M2.5 12H7M17 12H21.5';
const reticle = c(12, 12, 7.75);
const spirit = 'M4 11A8 8 0 1 1 20 11V20Q20 22 18.5 20.75L16 18.75L13 20.875Q12 21.625 11 20.875L8 18.75L5.5 20.75Q4 22 4 20Z';
const eyes = v(9, 9, 4.5) + v(15, 9, 4.5);
const life = sign(favorite, 8, 8.75, 1.125)[0];
const gauge = r(3, 16.5, 18, 4.5, 2.25);
const dice = 'M11 2.875Q12 2.25 13 2.875L19.25 6.5Q20.25 7 20.25 8.25V15.75Q20.25 17 19.25 17.5L13 21.125Q12 21.75 11 21.125L4.75 17.5Q3.75 17 3.75 15.75V8.25Q3.75 7 4.75 6.5Z';
const triangle = 'M12 7L6.5 16H17.5Z';
const edges = 'M12 7V2.75M6.5 16L3.875 17M17.5 16L20.125 17M12 7H20M12 7H4';

export default [
  controller('gamepad', 'controller console joypad stick konsol stik pengendali kontroler pengontrol',
    pad, padFill + padCross + buttons, { light: pad, dark: padCross + buttons }, padCross + buttons),
  controller('joystick', 'arcade controller stick retro arkade tuas kendali',
    base + stick + 'M9.5 10.75V15.5M16.5 12H19', [base, c(9.5, 6.75, 5), v(9.5, 10, 6, 3), h(15, 11.5, 5.5)],
    { light: base, dark: stick, darkStroke: 'M9.5 10.75V15.5M16.5 12H19' }),
  controller('handheld-console', 'portable controller display konsol portabel layar genggam',
    portable + rails, [left + c(4.75, 10, 1.25), right + c(19.25, 14, 1.25), r(8.875, 4.25, 6.25, 15.5, 1.25)],
    { light: portable, dark: joysticks, darkStroke: rails }, joysticks),
  controller('arcade-machine', 'retro cabinet coin arcade mesin arkade koin',
    arcade + shelf, [panel(4.1, 1.6, 15.8, 3.65, 2.181, 2.181, 1, 1),
      'M4.1 6.75H19.9L18.4 11.875H5.6ZM5.6 13.5H18.4L20.4 16V20.15A2.25 2.25 0 0 1 18.15 22.4H5.85A2.25 2.25 0 0 1 3.6 20.15V16Z' + slots + h(6.5, 15.25, 11, 1.5)],
    { light: arcade, dark: crt + slots, darkStroke: 'M4.5 15.5H19.5' }, slots),
  controller('game-cartridge', 'retro card save console cartridge kartu kaset kartrid konsol',
    cartridge + label, cartridge + label + notch, { light: cartridge, dark: label + notch }, notch),
  controller('racing-wheel', 'steering simulator race balap simulasi setir kemudi',
    wheel + spokes, grip + c(12, 12.75, 1.5), { light: wheel, dark: c(12, 12.75, 1.5), darkStroke: spokes }, c(12, 12.75, 1)),
  controller('directional-pad', 'controls dpad d pad controller up down tombol kendali arah',
    dpad, dpad + arrows, { light: dpad, dark: arrows }, arrows),

  game('playing-card', 'poker ace hearts kartu remi hati as', card,
    r(4, 1.75, 16, 20.5, 3.75) + ace + indices, { light: card, dark: ace + indices }, ace + indices),
  game('playing-cards', 'deck poker diamond cards setumpuk kartu remi wajik',
    front + rear, [r(2, 5.5, 15.5, 16.75, 4.25) + diamond, back], { light: front, dark: diamond, darkStroke: rear }, diamond),
  game('poker-chip', 'casino bet token chip koin kasino taruhan',
    chip + hub + stripes.map(([line]) => line).join(''), c(12, 12, 10.5) + c(12, 12, 5.75) + c(12, 12, 4) + bands,
    { light: chip, dark: hub + bands }),
  game('domino', 'tile dice board gaple kartu balok dadu papan',
    bone + 'M6 12H18', r(5, 1.5, 14, 21, 4) + pips + h(7, 12, 10, 1.75),
    { light: bone, dark: pips, darkStroke: 'M6 12H18' }, pips),
  game('dice-d20', 'role playing rpg polyhedral tabletop twenty dadu dua puluh sisi',
    dice + triangle + edges, dice + 'M12 4.5L4.875 16.875H19.125Z' + 'M12 9L8.5 15H15.5Z',
    { light: dice, dark: triangle, darkStroke: edges }),
  game('sword', 'blade weapon rpg battle pedang senjata pertarungan',
    blade + guard, [bladeFill, diagonal(4.75, 10.75, 13.25, 19.25), diagonal(3.5, 20.5, 9, 15), c(3.5, 20.5, 2.125)],
    { light: blade, dark: pommel, darkStroke: guard }, pommel),
  game('swords', 'duel versus battle fight multiplayer crossed pedang silang lawan bertarung',
    bladeA + bladeB + hilts,
    [bladeA, 'M10.875 5.875L9.75 4.75L3.75 2.25L6.25 8.25L7.375 9.375ZM16.625 11.625L13.125 15.125L15.375 17.375L18.875 13.875Z',
      diagonal(3.5, 12.25, 10, 18.75), diagonal(20.5, 12.25, 14, 18.75), diagonal(6.75, 15.5, 2.75, 19.5), diagonal(17.25, 15.5, 21.25, 19.5)],
    { light: rearBlade, dark: bladeA, darkStroke: hilts }),
  game('potion', 'rpg elixir magic flask drink bottle ramuan sihir botol minuman',
    bottle + cap + wave, [cap, 'M9 7.5H15A7.5 7.5 0 1 1 9 7.5ZM7 12Q9.5 11 12 12Q14.5 13 17 12a1 1 0 0 1 .75 2Q14.5 15.25 12 14Q9.5 12.75 6.25 14a1 1 0 0 1 .75-2Z'],
    { light: bottle, dark: cap + wave + 'A6.75 6.75 0 0 1 5.25 14Z' }),
  game('treasure-chest', 'reward loot box unlock harta karun peti hadiah',
    chest + 'M3 11H9M15 11H21' + latch, ['M1.75 10V9Q1.75 3 7.75 3H16.25Q22.25 3 22.25 9V10H16V9Q16 8 15 8H9Q8 8 8 9V10Z',
      'M1.75 12H8V14Q8 16 10 16H14Q16 16 16 14V12H22.25V17Q22.25 21 18.25 21H5.75Q1.75 21 1.75 17Z', r(9.75, 9.75, 4.5, 4.5, 1.25)],
    { light: chest, dark: [lid, latch] }),
  game('gem', 'diamond crystal premium jewel valuable berlian permata kristal intan',
    stone + facets, jewel, { light: stoneFill, dark: 'M12 2.75L8 9.75L12 21.25L16 9.75Z', darkStroke: 'M2.9 9.75H21.1' }),
  game('crosshair', 'aim focus target scope shooter bidik sasaran tembak',
    reticle + aim, [c(12, 12, 9) + c(12, 12, 6.5), c(12, 12, 2), h(1.25, 12, 7), h(15.75, 12, 7), v(12, 1.25, 7), v(12, 15.75, 7)],
    { lightStroke: reticle, darkStroke: aim, dark: c(12, 12, 1.5) }, c(12, 12, 1.5)),
  game('ghost', 'spirit monster halloween spooky hantu monster menyeramkan',
    spirit, spirit + eyes, { light: spirit, dark: eyes }, eyes),
  game('health-bar', 'life hit points lives energy hp status nyawa energi kesehatan hati',
    life + gauge + 'M13.5 16.5V21M16 6H21M16 10H19',
    [life, gauge + 'M13.5 17.25H18.75A1.5 1.5 0 0 1 18.75 20.25H13.5Q14.25 18.75 13.5 17.25Z', h(15, 6, 7), h(15, 10, 5)],
    { light: gauge, dark: life + r(3, 16.5, 10.5, 4.5, 2.25), darkStroke: 'M16 6H21M16 10H19' }),
  ...electronics,
];
