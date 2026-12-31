import { c, layeredIcon, r } from '../draw.mjs';
import { panel } from './shared-shapes.mjs';
import { sign, tick } from './controls-parts.mjs';
import { diagonal, dots, h, v } from './studio-common.mjs';

const travel = (id, ...parts) => layeredIcon(id, 'transport', ...parts);

// The two flights use the same side profile, pitched relative to a level runway.
const aircraft = [
  'M-8.25 2.75L-9.5 -1.5Q-9.75 -2.25 -8.75 -2.25L-7.75 -2.25L-5.5 .25L-1 .25L-3.75 -5.5' +
  'Q-4 -6.25 -3.25 -6.25L-1.75 -6.25L3.75 .25L6.75 .25C10.25 .25 10.75 3.5 7.25 3.5L-6.75 3.5Q-8 3.5 -8.25 2.75Z',
];
const runway = 'M3.25 20.75H20.75';
function flight(id, words, y, angle) {
  const [plane] = sign(aircraft, 12, y, .97, angle);
  const [filled] = sign(aircraft, 12, y, 1.08, angle);
  return travel('plane-' + id, 'airplane airport flight travel pesawat bandara penerbangan perjalanan ' + words,
    plane + runway, [filled, h(2, 20.75, 20, 2.5)], { light: plane, darkStroke: runway });
}
const tower = 'M6.75 6H17.25Q20 6 19.5 8L18.75 11Q18.25 12.75 16.25 12.75H7.75Q5.75 12.75 5.25 11L4.5 8Q4 6 6.75 6Z';
const towerFill = 'M6 5H18Q21.5 5 20.5 8.25L19.75 11.25Q19 13.5 16.5 13.5H7.5Q5 13.5 4.25 11.25L3.5 8.25Q2.5 5 6 5Z';
const towerBase = 'M8.5 12.75L7.75 21H16.25L15.5 12.75Z';
const antenna = 'M12 2.5V6';
const windows = h(7.75, 9.25, 8.5, 2.125);
const belt = r(2.5, 14.25, 19, 6.75, 3.25);
const belts = dots([[6.5, 17.625], [12, 17.625], [17.5, 17.625]], 1.25);
const bag = 'M5 14.25V10Q5 6.5 8.5 6.5H15.5Q19 6.5 19 10V14.25Z';
const handle = 'M9 6.5V4.5Q9 2.75 11 2.75H13Q15 2.75 15 4.5V6.5';
const handleFill = 'M8 6.5V4.25Q8 1.75 11 1.75H13Q16 1.75 16 4.25V6.5H14V4.75Q14 3.75 13 3.75H11Q10 3.75 10 4.75V6.5Z';
const rollers = 'M8 19V21.5M16 19V21.5';
const [check, checked] = sign(tick, 12, 12.75, .925);
const tag = 'M3.5 12L10.25 5.25Q11 4.5 12.25 4.5H16Q19 4.5 19 7.5V11.25Q19 12.5 18.25 13.25L11.5 20Q9.5 22 7.5 20L3.5 16Q1.5 14 3.5 12Z';
const tagFill = 'M2.75 11.25L9.5 4.5Q10.5 3.5 12 3.5H16Q20 3.5 20 7.5V11.5Q20 13 19 14L12.25 20.75Q9.5 23.5 6.75 20.75L2.75 16.75Q0 14 2.75 11.25Z';
const strap = 'M14.75 8.75L21 2.5';
const label = 'M7.5 12.75L11 16.25';
const seat = 'M7.75 5.25L10.5 13.25H16.5Q19.25 13.25 19.25 16Q19.25 18.25 16.5 18.25H9.5Q7 18.25 6.25 15.75L3.25 6.75C2 3 6.5 1.5 7.75 5.25Z';
const seatFill = 'M8.75 4.75L11.25 12.25H16.5Q20.25 12.25 20.25 16Q20.25 19.25 16.5 19.25H9.5Q6.25 19.25 5.25 16.25L2.25 7C.5 1.75 7 .25 8.75 4.75Z';
const rest = 'M14 13.25V11Q14 8.75 16.25 8.75H20.75';
const feet = 'M9 18.25V21.5M16 18.25V21.5';
const board = r(2.75, 6.75, 18.5, 14, 3.25);
const hangers = 'M7.5 2.75V6.75M16.5 2.75V6.75';
const trips = 'M11 11.5H17M11 16H14';
const signals = c(7, 11.5, 1.125) + c(7, 16, 1.125);

// Traffic and public transport.
const crossing = 'M5 3L19 11M5 11L19 3';
const lamps = c(6.25, 16.25, 2.625) + c(17.75, 16.25, 2.625);
const deck = 'M12 7V21.25M8.875 16.25H15.125';
const overpass = 'M2.5 9.25H21.5M5.5 9.25V12.5M18.5 9.25V12.5';
const lanes = 'M9.5 3L8.5 6M14.5 3L15.5 6M8.5 9.25L4 21M15.5 9.25L20 21';
const pavement = 'M9 9.25H15.5L20 21H4Z';
const highwayFill = 'M8.25 3Q8.5 2 9.75 2H14.25Q15.5 2 15.75 3L17 6H7ZM8 11.75H16L21 20Q22 22 20 22H4Q2 22 3 20Z';
const dividers = v(12, 12.5, 3, 2) + v(12, 17.5, 3.25, 2);
const kiosk = 'M4.25 20.75V7.75H13V20.75Z';
const roof = r(2.5, 3, 12.25, 4.75, 2.25);
const gate = 'M13 14.5L21 10.25';
const slot = h(6.75, 12, 3.75, 2);
const signboard = r(3, 3, 18, 18, 5.75);
const noParking = 'M9.25 17V9.25M12.5 7H13Q16.75 7 16.75 10.5Q16.75 11.25 16.5 12';
const parkingFill = 'M6.25 2.75Q7.5 2 9 2H15Q22 2 22 9V15Q22 16.5 21.25 17.75Z' +
  'M2.75 6.25Q2 7.5 2 9V15Q2 22 9 22H15Q16.5 22 17.75 21.25Z';
const letter = 'M8 17V12L10.25 14.25V17a1.125 1.125 0 0 1-2.25 0ZM10.25 5.5H13Q18.75 5.5 17.75 13L15.5 10.75Q15.25 7.75 12.5 7.75Z';
const slash = 'M3.25 3.25L20.75 20.75';
const bend = 'M3.5 21C3.5 10.75 15.25 10.75 9.5 3M20.5 21C20.5 14 13.5 14.25 15.5 11C17 8.5 17.75 6 15 3';
const bendFill = 'M2.25 20.75Q2 22 3.75 22H20.5Q22 22 21.75 20.5C21.75 14 15.5 14.25 16.75 11.25Q20 5.75 15.5 2H8.5Q7.25 2 8.25 3.5C14.25 10.75 2.25 11 2.25 20.75Z';
const stripes = 'M11.5 19.5V17.25M12.5 12.75L13 11.75M13.5 7V6';
const cuts = v(11.5, 16.25, 4.5, 2) + diagonal(12.5, 13.25, 13.25, 11.5, .9) + v(13.5, 5, 3, 1.75);
const pass = 'M3 7Q3 4 6 4H18Q21 4 21 7V9.75a2.25 2.25 0 0 0 0 4.5V17Q21 20 18 20H6Q3 20 3 17V14.25a2.25 2.25 0 0 0 0-4.5Z';
const coach = r(8, 7, 8, 8, 2.5);
const rails = 'M9.5 14.75L8 17M14.5 14.75L16 17M8 11.25H16';
const carriage = r(7.5, 6.5, 9, 8.75, 2.5) + r(9.25, 8, 5.5, 2.875, .875) + c(12, 13, .875);
const ticket = 'M2 7Q2 3 6 3H18Q22 3 22 7V9a3 3 0 0 0 0 6V17Q22 21 18 21H6Q2 21 2 17V15a3 3 0 0 0 0-6Z';
const trainCut = 'M7.5 9Q7.5 6.5 10 6.5H14Q16.5 6.5 16.5 9V13Q16.5 14.25 15.5 14.75L16.875 17a1 1 0 0 1-1.75 1L13.5 15.25H10.5L8.875 18a1 1 0 0 1-1.75-1L8.5 14.75Q7.5 14.25 7.5 13Z' +
  r(9.25, 8, 5.5, 2.875, .875) + c(12, 13, .875);
const hull = 'M2.75 13.5H21.25L19.25 16.25Q18.5 17.5 16.5 17.5H7.5Q5.5 17.5 4.75 16.25Z';
const cabin = 'M6 13.5V9.75Q6 7 8.75 7H14Q15 7 16 8.5L19 13.5Z';
const wake = 'M2.75 20.25Q5.5 22.25 8.75 20.25Q12 22.25 15.25 20.25Q18.5 22.25 21.25 20.25';
const wakeFill = 'M2.25 21.25a1 1 0 0 1 1-1.75Q6 21 8.75 19.25Q12 21 15.25 19.25Q18 21 20.75 19.5a1 1 0 0 1 1 1.75Q18.5 23 15.25 21.5Q12 23 8.75 21.5Q5.5 23 2.25 21.25Z';
const ports = c(9.5, 10.25, 1.125) + c(13.5, 10.25, 1.125);

export default [
  flight('takeoff', 'departure departing leaving lepas landas berangkat keberangkatan', 10.5, -21),
  flight('landing', 'arrival arriving land touchdown mendarat pendaratan tiba kedatangan', 9.5, 21),
  travel('airport-tower', 'air traffic control flight airplane terminal menara bandara pesawat penerbangan udara',
    tower + towerBase + antenna, [towerFill + windows, 'M7.5 15H16.5L17.25 22H6.75Z', v(12, 1.5, 5)],
    { light: towerBase, dark: tower + windows, darkStroke: antenna }, windows),
  travel('baggage-claim', 'airport conveyor belt suitcase luggage travel carousel ambil pengambilan bagasi koper bandara perjalanan',
    belt + bag + handle, [r(1.5, 13.75, 21, 8.25, 4) + belts, r(4.25, 5.75, 15.5, 6.5, 2.25), handleFill],
    { light: belt, dark: [bag, belts], darkStroke: handle }, belts),
  travel('luggage-tag', 'travel suitcase label address baggage ticket name bag tag koper bagasi nama alamat perjalanan',
    tag + strap + label, [tagFill + c(14.75, 8.75, 2.25) + diagonal(7.5, 12.75, 11, 16.25, 1.1), diagonal(15.5, 8, 21, 2.5)],
    { light: tag, darkStroke: strap + label, dark: c(14.75, 8.75, 1.25) }, c(14.75, 8.75, 1.25)),
  travel('suitcase-check', 'luggage baggage travel check in ready verified checked bag koper bagasi perjalanan centang siap terdaftar',
    r(5, 6.5, 14, 12.5, 4.25) + handle + rollers + check,
    [r(4, 5.5, 16, 14.5, 4.75) + checked, handleFill, v(8, 18.75, 3.75), v(16, 18.75, 3.75)],
    { light: r(5, 6.5, 14, 12.5, 4.25), darkStroke: handle + rollers + check }),
  travel('seat', 'airplane train passenger chair reservation ticket travel kursi duduk penumpang pesawat kereta reservasi',
    seat + rest + feet, [seatFill, 'M12.75 13.25V11Q12.75 7.5 16.25 7.5H21a1.25 1.25 0 0 1 0 2.5H16.25Q15.25 10 15.25 11V13.25Z',
      v(9, 18.25, 4.25), v(16, 18.25, 4.25)], { light: seat, darkStroke: rest + feet }),
  travel('departure-board', 'airport arrivals departures gate train schedule timetable flight papan jadwal keberangkatan kedatangan bandara kereta',
    board + hangers + trips, [r(1.75, 5.75, 20.5, 16, 4) + signals + h(10, 11.5, 8, 2.25) + h(10, 16, 5, 2.25),
      v(7.5, 1.5, 6), v(16.5, 1.5, 6)], { light: board, darkStroke: hangers + trips, dark: signals }, signals),
  travel('railway-crossing', 'train track railroad rail warning sign signals kereta api rel perlintasan rambu peringatan',
    crossing + deck + lamps, [diagonal(5, 3, 19, 11, 1.375), diagonal(5, 11, 19, 3, 1.375), v(12, 7, 15.5), h(6, 16.25, 12), c(6.25, 16.25, 3.25), c(17.75, 16.25, 3.25)],
    { lightStroke: deck, dark: lamps, darkStroke: crossing }),
  travel('highway', 'motorway overpass freeway road bridge expressway jalan bebas hambatan tol jembatan layang',
    lanes + overpass, [highwayFill + dividers, h(1.5, 9, 21), v(5, 9, 5), v(19, 9, 5)],
    { light: pavement, dark: dividers, darkStroke: 'M9.5 3L8.5 6M14.5 3L15.5 6' + overpass }, dividers),
  travel('toll-booth', 'road fee payment highway gate barrier ticket gerbang tol jalan bayar pos palang tiket',
    kiosk + roof + gate + 'M3 20.75H16.5',
    [panel(3.35, 9.75, 10.55, 11, 1) + slot, panel(1.6, 2.1, 14.05, 6.55, 3.15),
      diagonal(13, 14.5, 21, 10.25, .902), panel(2.1, 19.85, 15.3, 1.8, .9)],
    { light: kiosk, dark: [roof, slot], darkStroke: gate + 'M3 20.75H16.5' }, slot),
  travel('parking-off', 'no parking prohibited zone car sign dilarang parkir mobil larangan rambu',
    signboard + noParking + slash, [parkingFill + letter, diagonal(3.25, 3.25, 20.75, 20.75, 1.125)],
    { light: signboard, darkStroke: noParking + slash }),
  travel('road-curve', 'bend winding curved route street turn lane jalan berkelok tikungan belokan jalur',
    bend + stripes, bendFill + cuts, { light: bendFill, darkStroke: stripes }),
  travel('train-ticket', 'rail railway travel train pass station tiket kereta api perjalanan stasiun',
    pass + coach + rails, ticket + trainCut, { light: pass, dark: carriage, darkStroke: 'M9.5 14.75L8 17M14.5 14.75L16 17' }),
  travel('ferry', 'ship boat passenger cruise water sea harbor port transport kapal feri penumpang laut pelabuhan penyeberangan',
    hull + cabin + wake + 'M9 7V3H13V7', [hull, 'M5 12V9Q5 6 8 6H14Q16 6 17 8L19 12Z' + ports, r(8, 2, 6, 5, 1.5), wakeFill],
    { light: cabin, dark: [hull, ports, r(9, 3, 4, 4, 1)], darkStroke: wake }, ports),
];
