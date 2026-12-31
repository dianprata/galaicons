import { c, layeredIcon } from '../draw.mjs';
import { favorite, minus, plus, sign } from './controls-parts.mjs';
import { clock, search, share, star, user } from './file-symbols.mjs';
import { diagonal, h, v } from './studio-common.mjs';
import roads from './travel-extra-routes.mjs';
import transport from './travel-extra-transport.mjs';

const maps = (id, ...parts) => layeredIcon(id, 'maps', ...parts);

// The center of the mark is at the latitude of the check in map-pin-check.
const marker = 'M20 10.5C20 16.4 12 22 12 22C12 22 4 16.4 4 10.5A8 8 0 0 1 20 10.5Z';
const pinFill = 'M20.75 10.5C20.75 15.65 15.45 20.55 13 22Q12 22.65 11 22C8.55 20.55 3.25 15.65 3.25 10.5A8.75 8.75 0 0 1 20.75 10.5Z';
const pin = (id, words, ...parts) => maps('map-pin-' + id,
  'location destination marker peta lokasi penanda tujuan ' + words, ...parts);
function pinStroke(id, words, mark, scale, rotation = 0) {
  const [line, fill] = sign(mark, 12, 10.5, scale, rotation);
  return pin(id, words, marker + line, pinFill + fill, { light: marker, darkStroke: line });
}
function pinStamp(id, words, shape, scale = 1) {
  const symbol = sign([shape], 12, 10.5, scale)[0];
  const cut = sign([shape], 12, 10.5, scale * 1.13)[0];
  return pin(id, words, marker, pinFill + cut, { light: marker, dark: symbol }, symbol);
}
const house = 'M-4.5 -.65Q-4.5 -1.5 -3.75 -2L-1 -4Q0 -4.75 1 -4L3.75 -2Q4.5 -1.5 4.5 -.65' +
  'L4.25 2.75Q4.15 4.25 2.5 4.25L1.2 4.25L1.2 1.5C1.2 0 -1.2 0 -1.2 1.5L-1.2 4.25L-2.5 4.25Q-4.15 4.25 -4.25 2.75Z';
const flag = 'M-4 4.25L-4 -3.65Q-4 -4.25 -3.5 -4.5C-.5 -6 1.25 -2.65 3.25 -4Q4.25 -4.5 4.25 -3.25' +
  'L4.25 .9C4.25 3.25 .5 1 -2.15 1.5L-2.15 4.25C-2.15 5.5 -4 5.5 -4 4.25Z';
const slash = 'M3 3L21 21';
const strike = diagonal(3, 3, 21, 21, 1.1);
const hidePin = 'M5.4 6.5Q4.5 8 4.5 10C4.5 16.15 10.25 21.25 12 21.25Q13.75 21.25 16.5 17.25' +
  'M9 3.15A7.5 7.5 0 0 1 19 12.7M8.75 8.75A3.5 3.5 0 0 0 13.5 13.5';
const splitPin = 'M7 3.5C12.75 -1 21 3.25 20.5 11Q20.35 13.5 19 15.5L15.5 12A3.875 3.875 0 0 0 10.5 7Z' +
  'M4.25 7.75Q3.75 8.75 3.75 10.25Q4 16 11 21.75Q12 22.5 13 21.75L15.75 19.25L10.75 14.25Q8.5 13.5 8.25 11.75Z';
const shareMark = sign([share], 12, 10.25, .86)[0];

// A short floating marker leaves space for the orbit or terrain tile.
const floating = 'M17.25 8C17.25 11 13.75 15.25 12 15.25S6.75 11 6.75 8A5.25 5.25 0 0 1 17.25 8Z';
const floatingFill = 'M18.25 8C18.25 11.75 14.15 16.25 12 16.25S5.75 11.75 5.75 8A6.25 6.25 0 0 1 18.25 8Z';
const orbit = 'M5.5 14.5C.25 16.25 2.5 21 12 21S23.75 16.25 18.5 14.5';
const orbitFill = 'M4.5 14C-1 16.5 1.75 22.25 12 22.25S25 16.5 19.5 14C18 13.3 17.25 15.5 18.5 16.25' +
  'C21.75 18 17.5 20 12 20S2.25 18 5.5 16.25C6.75 15.5 6 13.3 4.5 14Z';
const tile = 'M4.25 10.75L2.75 11.5Q1.75 12 2.75 12.5L10.75 16.5Q12 17.25 13.25 16.5L21.25 12.5Q22.25 12 21.25 11.5L19.75 10.75';
const tileBase = 'M3 16.75L10.75 20.75Q12 21.5 13.25 20.75L21 16.75';
const tileFill = 'M4.5 10L2.25 11.25Q1 12 2.25 12.75L10.75 17Q12 17.75 13.25 17L21.75 12.75Q23 12 21.75 11.25L19.5 10' +
  'Q17.5 13 13 15Q12 15.5 11 15Q6.5 13 4.5 10Z';
const tileBaseFill = 'M2.5 18a1.25 1.25 0 0 1 1-2.25L11 19.5Q12 20 13 19.5L20.5 15.75a1.25 1.25 0 0 1 1 2.25L13 22Q12 22.5 11 22Z';
const mapPin = 'M16.25 7C16.25 10 12.75 12.75 12 12.75S7.75 10 7.75 7A4.25 4.25 0 0 1 16.25 7Z';
const pinTop = 'M17 7C17 10.5 13.25 13.5 12 13.5S7 10.5 7 7A5 5 0 0 1 17 7Z';

// The pleat is interrupted where a search lens or route crosses the map.
const folded = 'M21 9.5V5Q21 3 19 3.75L15 5.5L9 3.25L4.25 5.25Q3 5.75 3 7V19Q3 20.5 4.25 20L9 18L11 18.75';
const folds = 'M9 3.5V18M15 5.5V8.5';
const paper = 'M2 7Q2 5 3.75 4.25L8 2.5V17.75Q8 19.25 6.75 19.75L3.75 21Q2 21.75 2 19.5Z' +
  'M10 2.5L14 4V8.5Q11 9.5 10 12.5ZM16 4.25L20.25 2.5Q22 1.75 22 3.75V10Q19 8 16 8.25Z';
const glass = c(16, 15, 4.125) + 'M19 18L21.5 20.75';
const glassFill = [c(16, 15, 5.125) + c(16, 15, 2.75), diagonal(19.25, 18.25, 21.5, 20.75)];
const atlas = 'M3 7Q3 5.75 4.25 5.25L9 3.25L15 5.5L19 3.75Q21 3 21 5V17Q21 18 19.5 18.75L15 20.75L9 18L4.25 20Q3 20.5 3 19Z';
const pleats = 'M9 3.5V7.25M15 5.5V7M9 16.5V18M15 14.75V20.5';
const guide = 'M7.25 13.5L10.5 10.75Q11.25 10 12 10.75L13.25 12Q14 12.75 14.75 12L17.5 9.75';
const guideFill = 'M6.5 12.75L9.75 10Q11.25 8.5 12.75 10L14 11.25L16.75 9a1 1 0 0 1 1.5 1.5L15.5 12.75Q14 14.25 12.5 12.75L11.25 11.5L8 14.25a1 1 0 0 1-1.5-1.5Z';
// Flat lands at the folds keep the tip of each cut flush with the paper.
const atlasFill = 'M2.1 7Q2.1 5.15 3.9 4.45L8.125 2.35H9.875L14.125 4.35H15.875L19 2.8Q21.9 1.7 21.9 5V17Q21.9 18.75 20 19.5L15.875 21.65H14.125L9.875 19.1H8.125L4.55 20.9Q2.1 22 2.1 19Z';
const edgeCuts = 'M8.125 2.35H9.875V7a.875 .875 0 0 1-1.75 0ZM14.125 4.35H15.875V7a.875 .875 0 0 1-1.75 0Z' +
  'M8.125 19.1H9.875V16.125a.875 .875 0 0 0-1.75 0ZM14.125 21.65H15.875V15.625a.875 .875 0 0 0-1.75 0Z';

const world = 'M11 3A9 9 0 1 0 21 15.25M3 11.75H11M12 3Q4.25 12 12 21Q14.25 19 15.25 16.75';
const earth = 'M11.25 2A10 10 0 1 0 22 14.25Q19.25 17.5 17.75 16.75Q10.25 11 11.25 2Z';
const oceans = 'M3.5 10.75Q4.25 6.75 8.75 4.5Q7.25 7.5 7.25 10.75ZM3.5 13H7.25Q7.5 16.25 9.25 19.75Q4.5 17.5 3.5 13Z';
const destination = 'M21.5 6.75C21.5 10 18.25 13.75 17.25 13.75S13 10 13 6.75A4.25 4.25 0 0 1 21.5 6.75Z';
const destinationFill = 'M22.25 6.75C22.25 10.5 18.5 14.5 17.25 14.5S12.25 10.5 12.25 6.75A5 5 0 0 1 22.25 6.75Z';
const gps = 'M9.75 4.5A7.875 7.875 0 0 1 19.5 14.5M17.5 17.5A7.875 7.875 0 0 1 6.5 6.5';
const ticks = 'M12 2.5V4.125M12 19.875V21.5M2.5 12H4.125M19.875 12H21.5';
const gpsFill = 'M7 4.125A9.25 9.25 0 0 1 19.875 17ZM4.125 7A9.25 9.25 0 0 0 17 19.875Z';

export default [
  pinStroke('plus', 'new add save baru tambah simpan', plus, .875),
  pinStroke('minus', 'remove delete kurang hapus hilangkan', minus, .875),
  pinStroke('x', 'cancel remove invalid batal salah hapus', plus, .99, 45),
  pinStamp('heart', 'love favorite saved hati favorit tersimpan suka', favorite[0], .91),
  pinStamp('star', 'favorite featured bookmark bintang unggulan favorit', star, .875),
  pinStamp('search', 'nearby find search cari sekitar terdekat', search, .93),
  pinStamp('home', 'home house address rumah alamat tempat tinggal', house),
  pinStamp('user', 'person people contact profile orang kontak pengguna profil', user),
  pinStamp('clock', 'time schedule history jam waktu jadwal riwayat', clock),
  pinStamp('flag', 'flag checkpoint finish milestone bendera akhir finis', flag, .9),
  maps('location-off', 'pin gps disabled unavailable hidden peta lokasi mati nonaktif sembunyi',
    hidePin + slash, [splitPin, strike], { light: marker, dark: c(12, 10.5, 2.875), darkStroke: slash }),
  maps('location-live', 'pin tracking current gps position locate real time lokasi langsung posisi saat ini lacak',
    floating + orbit, [floatingFill + c(12, 8, 2.375), orbitFill], { light: floating, dark: c(12, 8, 1.75), darkStroke: orbit }, c(12, 8, 1.75)),
  maps('location-share', 'send pin sharing gps position kirim lokasi bagikan berbagi posisi',
    marker, pinFill + sign([share], 12, 10.25, .99)[0], { light: marker, dark: shareMark }, shareMark),
  maps('map-layers', 'terrain satellite view stack pin peta lapisan berlapis tumpukan tampilan lokasi',
    tile + tileBase + mapPin, [tileFill, tileBaseFill, pinTop + c(12, 7, 1.875)],
    { light: tileFill + tileBaseFill, dark: mapPin + c(12, 7, 1.375) }, c(12, 7, 1.375)),
  maps('map-search', 'find explore search area place peta cari pencarian tempat jelajah',
    folded + folds + glass, [paper, ...glassFill], { light: paper, darkStroke: glass }),
  maps('map-route', 'path direction itinerary journey travel peta rute arah jalur perjalanan',
    atlas + pleats + guide, atlasFill + edgeCuts + guideFill, { light: atlasFill, darkStroke: guide, dark: edgeCuts }),
  maps('globe-pin', 'world earth position international global destination bumi dunia lokasi tujuan internasional',
    world + destination, [earth + oceans, destinationFill + c(17.25, 6.75, 1.875)],
    { light: earth + oceans, dark: destination + c(17.25, 6.75, 1.375) }, c(17.25, 6.75, 1.375)),
  maps('locate-off', 'current position tracking gps disabled lokasi posisi saat ini pelacakan mati nonaktif',
    gps + ticks + slash, [gpsFill, h(1.5, 12, 3.5), h(19, 12, 3.5), v(12, 1.5, 3.5), v(12, 19, 3.5), strike],
    { lightStroke: gps + ticks, darkStroke: slash }),
  ...roads,
  ...transport,
];
