import { c, layeredIcon, r } from '../draw.mjs';
import { panel } from './shared-shapes.mjs';
import { key, keyFill } from './people.mjs';
import { plus, sign, tick } from './controls-parts.mjs';
import { diagonal, dots, h, v } from './studio-common.mjs';

const security = (id, ...art) => layeredIcon(id, 'security', ...art);

// Key variants retain the bow and teeth of the original diagonal key.
function keyAction(id, words, angle) {
  const [line] = sign(plus, 4.375, 4.5, angle ? .56 : .51, angle);
  const [, fill] = sign(plus, 4.375, 4.5, angle ? .72 : .58, angle);
  const hole = c(16.25, 7.75, 1.5);
  return security('key-' + id, 'access permission kunci izin akses ' + words,
    key + line, [keyFill, fill], { light: key, dark: hole, darkStroke: line }, hole);
}
const bow = c(7.25, 12, 4.75);
const teeth = 'M12 12H21V15.5M16.5 12V14.5';
const keyRing = c(7.25, 12, 5.75) + c(7.25, 12, 2.75);
const keyTeeth = 'H20.25Q22.25 10.5 22.25 12.5V15.5a1.375 1.375 0 0 1-2.75 0V13.5H17.75V14.5a1.25 1.25 0 0 1-2.5 0V13.5';
const shaft = 'M10.5 10.5' + keyTeeth + 'H10.5Z';
// Follow the outside arc of the ring where the two colors meet.
const keyStem = 'M12.8 10.5' + keyTeeth + 'H12.8A5.75 5.75 0 0 0 12.8 10.5Z';

// A passkey pairs a portrait with an upright key that spans the full height.
const head = c(7.25, 6.875, 3.625);
const shoulders = 'M2.5 18.5C3 12.25 12 12.25 12.5 18.5C12.8 22 2.2 22 2.5 18.5Z';
const person = c(7.5, 7.25, 4.625) + 'M1.5 18.4C2.3 10.9 12.7 10.9 13.5 18.4C14 23.3 1 23.3 1.5 18.4Z';
const upright = c(18, 7, 3.25) + 'M18 10.25V20.5M18 15H20.5M18 19H21';
const uprightFill = [c(18, 7, 4.375) + c(18, 7, 1.875), v(18, 9.5, 12.25, 2.75), h(18, 15, 3.75), h(18, 19.5, 4.25)];

const device = 'M3 12V9.5Q3 6 6.5 6H13Q16.5 6 16.5 9.5V14.5Q16.5 17.5 13.5 18Q9.75 18.75 6 18Q3 17.5 3 14.5Z';
const connector = 'M16.5 8.25H20.25Q21.5 8.25 21.5 9.5V14.5Q21.5 15.75 20.25 15.75H16.5';
const contact = c(8.75, 12, 2.5);

// Leave a gap for validation and reset marks instead of painting over the field.
const field = 'M8 18H6.75Q2.75 18 2.75 14V8Q2.75 4 6.75 4H15.75Q19.75 4 19.75 8';
const fieldFill = 'M1.75 8Q1.75 3 6.75 3H15.75Q20.75 3 20.75 8V9Q20.75 10.5 19 10.5H16Q10 10.5 10 17Q10 19 8.25 19H6.75Q1.75 19 1.75 14Z';
const fieldDots = dots([[7, 7.75], [11.25, 7.75], [15.5, 7.75]], 1.2);
const verify = sign(tick, 16.5, 17, 1.115);
const reset = [
  'M13.5 15.5A4.125 4.125 0 1 1 14.5 20M12.75 12.75V16H16',
  'M11.8 13.25a1 1 0 0 1 2 0V13.5A5.125 5.125 0 1 1 13.75 20.75a1 1 0 0 1 1.5-1.5A3.075 3.075 0 1 0 15 15.1H16a1 1 0 0 1 0 2H13Q11.8 17.1 11.8 15.9Z',
];
function passwordAction(id, words, [line, fill]) {
  return security('password-' + id, 'passcode kata sandi ' + words, field + line,
    [fieldFill + fieldDots, fill], { light: fieldFill, dark: fieldDots, darkStroke: line }, fieldDots);
}

const passwordDots = dots([[6, 5], [12, 5], [18, 5]], 1.625);
const lid = 'M2.75 15.5C6.25 8 17.75 8 21.25 15.5';
const lowerLid = 'C17.75 23 6.25 23 2.75 15.5Z';
const pupil = c(12, 15.5, 2.25);
const lashes = 'M6 14.9L4.25 17.5M12 16.75V20M18 14.9L19.75 17.5';
const closedLid = 'M3.25 11.5C6.5 18.5 17.5 18.5 20.75 11.5';
const wink = 'M2.2 12C1.55 10.5 3.8 9.5 4.5 11C7.5 17 16.5 17 19.5 11C20.2 9.5 22.45 10.5 21.8 12C18 20.3 6 20.3 2.2 12Z';

// Fixed-width rims keep three distinct inputs even when the underline is bold.
const centers = [4.5, 12, 19.5];
const slots = centers.map(x => r(x - 2.875, 4.25, 5.75, 11.5, 2.5));
const rims = centers.map(x => r(x - 1.8125, 5.5, 3.625, 9, 1.375));
const digits = c(4.5, 10, .875) + c(12, 10, .875);
const caret = v(19.5, 8, 4, 1.25);
const underline = 'M8.5 19.5Q12 20.5 15.5 19.5';
const phone = r(2.5, 3, 9.75, 18, 3.5);
const code = dots([[5.125, 11.5], [7.375, 11.5], [9.625, 11.5]], .75);
const approval = sign(tick, 18.625, 12, .71);
const timer = 'M12 2.75A9.25 9.25 0 1 0 21.25 12';
const countdown = 'M16.5 3.75L16.6 3.8M20.2 7.4L20.25 7.5';
const timerCode = dots([[7.5,12], [12,12], [16.5,12]], 1.25);
const ticket = 'M3 8V6.5Q3 3 6.5 3H17.5Q21 3 21 6.5V8Q21 9 20 9.5C17.75 10.5 17.75 13.5 20 14.5Q21 15 21 16V17Q21 20 17.5 20.5Q12 21.5 6.5 20.5Q3 20 3 17V16Q3 15 4 14.5C6.25 13.5 6.25 10.5 4 9.5Q3 9 3 8Z';
const backups = [8, 12, 16].map(y => c(8.5, y, .95) + h(11, y, 5, 1.75)).join('');

// Shorten the right ridge to make space for the confirmation mark.
const outer = 'M3 12A9 9 0 0 1 21 12';
const outerFill = 'M1.9 12A10.1 10.1 0 0 1 22.1 12a1.1 1.1 0 0 1-2.2 0A7.9 7.9 0 0 0 4.1 12a1.1 1.1 0 0 1-2.2 0Z';
const ridge = 'M6 17Q7 15 7 12A5 5 0 0 1 17 12M12 11.5Q12.1 17.08 9.5 20.5';
const ridgeFill = 'M5 16.6Q6 14.5 6 12A6 6 0 0 1 18 12a1 1 0 0 1-2 0A4 4 0 0 0 8 12Q8 15 7 17.4A1.08 1.08 0 0 1 5 16.6ZM11 11.5Q11.09 16.89 8.65 19.9A1.04 1.04 0 0 0 10.35 21.1Q13.11 17.6 13 11.5A1 1 0 0 0 11 11.5Z';
const accepted = sign(tick, 17.875, 18.25, .875);
const slash = 'M3 3L21 21';
const interrupted = 'M3 12Q3 7 5.75 5.75M10.5 3.15Q12 2.75 14 3.25C19 4.25 21 8 21 13.5M6 17Q7 15 7 12Q7 10 8.5 8.5M14.5 7.5Q16 8.25 16.75 10.5M12 12Q12 17 9.5 20.5M15.25 20L16.25 16.25';
const splitRidges = [
  'M1.9 12Q2 7 4.7 5L6.2 6.5Q4.2 8.5 4.1 12a1.1 1.1 0 0 1-2.2 0Z',
  'M7.65 2.9Q12 1 16 2.8Q22 5.4 22 12V14a1 1 0 0 1-2 0V12Q20 6 14.5 4.4Q12 3.5 9.3 4.55Z',
  'M5 16.6Q6 14.5 6 12Q6 9.9 7.5 8L9 9.5Q8 10.5 8 12Q8 15 7 17.4A1.08 1.08 0 0 1 5 16.6Z',
  'M12 6Q17.5 6.5 18 12Z',
  'M11 12Q11 17 8.65 19.9A1.05 1.05 0 0 0 10.35 21.1Q12.5 18.25 13 14Z',
  diagonal(15.25, 20, 15.8, 18.5, 1),
];

// Incognito hat with a concave brim and two round lenses.
const crown = 'M5.5 10L7.5 4.5Q8 3 9.75 3.5Q12 4.25 14.25 3.5Q16 3 16.5 4.5L18.5 10';
const brim = 'M2.5 9.75Q12 11.75 21.5 9.75';
const glasses = c(6.5, 17.5, 3.25) + c(17.5, 17.5, 3.25);
const bridge = 'M9.75 17.25Q12 15.5 14.25 17.25';
const brimFill = 'M2.5 8.5Q12 10.5 21.5 8.5C23 8.25 23.45 10.75 21.75 11Q12 13 2.25 11C.55 10.75 1 8.25 2.5 8.5Z';
const bridgeFill = 'M9 16Q12 14.25 15 16V18.5Q12 16.75 9 18.5Z';

// A wall of staggered bricks below a flame.
const wall = panel(2.9, 12.4, 18.2, 8.45, 2.25);
const masonry = 'M2.9 16.625H21.1M7.75 12.4V16.625M16.25 12.4V16.625M12 16.625V20.85';
const bricks = [
  panel(2, 11.5, 5, 4.375, 3.15, 1.25, 1.25, 1.2),
  r(8.5, 11.5, 7, 4.375, 1.25),
  panel(17, 11.5, 5, 4.375, 1.25, 3.15, 1.2, 1.25),
  panel(2, 17.375, 9.25, 4.375, 1.2, 1.375, 1.375, 3.15),
  panel(12.75, 17.375, 9.25, 4.375, 1.375, 1.2, 3.15, 1.375),
];
const flame = 'M6.75 12.4C5.5 9.25 7.25 7.25 9.25 6Q9 8 10.5 8.75Q13 6.25 12 2.65C16.5 4.25 18.75 8.75 17.25 12.4';
const fire = 'M6 10C5.5 8.25 7 5.75 9.75 4.75Q9.25 6.75 10.5 7.25Q12.25 5 11.5 1.75C15 2.5 18.25 6 18 10Z';

// Wall-mounted security camera. Tilt the hood and lens together about the hinge.
const [hood, hoodFill] = sign([
  'M-7 -4Q-7 -5.5 -5.5 -5.5L9 -5.5Q10.5 -5.5 9.75 -4.25L6 .75Q5.5 1.5 4.5 1.5L-5 1.5Q-7 1.5 -7 -.5Z',
  'M-8 -4Q-8 -6.5 -5.5 -6.5L9 -6.5Q12 -6.5 10.25 -3.5L6.75 1.25Q6 2.5 4.5 2.5L-5 2.5Q-8 2.5 -8 -.5Z',
], 10, 10.25, 1, 19);
const [lens, lensFill] = sign([
  'M9 -3L9 1.5Q9 2.5 8 2.5L5 2.5L4.5 1.5',
  'M11 -.75L11 2Q11 3.75 9.25 3.75L7.65 3.75Z',
], 10, 10.25, 1, 19);
const bracket = 'M3 14V21M3 18H8Q10 18 10 16V12';
// Overlap the Solid hinge slightly. The primary ink ends at the tilted hood.
const support = joint => [v(3, 13.25, 9), 'M3 16.75H7.75Q8.75 16.75 8.75 15.75' + joint + 'V16Q11.25 19.25 8 19.25H3Z'];

export default [
  security('passkey', 'passwordless sign in account identity biometric access kunci sandi masuk tanpa kata sandi akun biometrik',
    head + shoulders + upright, [person, ...uprightFill], { light: person, dark: uprightFill }),
  security('security-key', 'hardware usb token fido u2f authenticator kunci keamanan fisik perangkat autentikasi',
    device + connector + contact, [r(2, 5, 14.5, 14, 4.5) + c(8.75, 12, 3), r(18, 7.25, 4.5, 9.5, 1.5)],
    { light: device, dark: [connector + 'Z', contact] }),
  security('key-round', 'door traditional access kunci bulat pintu rumah',
    bow + teeth, [keyRing, shaft], { light: keyRing, dark: keyStem }),
  keyAction('plus', 'add create grant tambah buat izinkan', 0),
  keyAction('x', 'revoke remove delete cabut hapus tolak', 45),
  passwordAction('check', 'valid verified correct benar terverifikasi validasi', verify),
  passwordAction('reset', 'recover forgot change restore lupa atur ulang ubah pulihkan', reset),
  security('password-show', 'show reveal visible eye tampilkan lihat kata sandi mata',
    lid + lowerLid, [passwordDots, lid + lowerLid + c(12, 15.5, 3)], { light: lid + lowerLid, dark: [pupil, passwordDots] }, passwordDots + pupil),
  security('password-hide', 'hide hidden invisible eye sembunyikan kata sandi rahasia mata tertutup',
    closedLid + lashes, [passwordDots, wink, diagonal(6, 15, 4.25, 17.5), v(12, 16.5, 4.75), diagonal(18, 15, 19.75, 17.5)],
    { light: passwordDots, dark: wink, darkStroke: lashes }, passwordDots),
  security('otp', 'one time password verification code pin sms token kode verifikasi sandi sekali pakai',
    underline, [slots.join('') + c(4.5, 10, 1.375) + c(12, 10, 1.375) + v(19.5, 7.25, 5.5, 1.75), h(7.25, 19.75, 9.5)],
    { light: slots, dark: digits + caret + h(7.5, 19.75, 9, 2) }, slots.join('') + rims.join('') + digits + caret),
  security('two-factor', '2fa mfa two step authentication verification phone autentikasi otentikasi dua faktor verifikasi dua langkah ponsel',
    phone + 'M6 17.5H8.75' + approval[0], [r(1.75, 2, 11.5, 20, 4.5) + code + h(5, 17.5, 4.75, 1.75), approval[1]],
    { light: phone, dark: code, darkStroke: 'M6 17.5H8.75' + approval[0] }, code),
  security('authenticator', 'totp authentication verification time app aplikasi autentikasi otentikasi verifikasi waktu',
    timer + countdown, ['M12 1.5A10.5 10.5 0 1 0 22.5 12a1.5 1.5 0 0 0-3 0A7.5 7.5 0 1 1 12 4.5a1.5 1.5 0 0 0 0-3Z',
      c(16.8, 4.25, 1.375), c(19.75, 7.5, 1.375), timerCode],
    { lightStroke: timer + countdown, dark: timerCode }, timerCode),
  security('recovery-codes', 'backup access account restore kode cadangan pemulihan akses akun',
    ticket, ticket + backups, { light: ticket, dark: backups }, backups),
  security('fingerprint-check', 'verified biometric accepted sidik jari biometrik terverifikasi berhasil',
    outer + ridge + accepted[0], [outerFill, ridgeFill, accepted[1]], { lightStroke: outer + ridge, darkStroke: accepted[0] }),
  security('fingerprint-off', 'disabled biometric unavailable sidik jari biometrik nonaktif mati',
    interrupted + slash, [...splitRidges, diagonal(3, 3, 21, 21, 1.25)], { lightStroke: interrupted, darkStroke: slash }),
  security('incognito', 'private privacy disguise hat glasses anonymous browser mode samaran rahasia penyamaran privasi anonim kacamata topi',
    crown + brim + glasses + bridge, [crown + 'Z', brimFill, c(6.5, 17.5, 4.25), c(17.5, 17.5, 4.25), bridgeFill],
    { light: glasses, dark: crown + 'Z', darkStroke: brim + bridge }),
  security('firewall', 'network security protection wall fire jaringan keamanan perlindungan tembok api',
    wall + masonry + flame, [fire, ...bricks], { light: fire, dark: bricks }),
  security('security-camera', 'cctv video surveillance monitor camera kamera keamanan pengawas pengawasan rekam',
    hood + lens + bracket, [hoodFill, lensFill, ...support('V12L11.25 12.86')],
    { light: hoodFill, dark: [lensFill, ...support('V12.466L11.25 13.326')] }),
];
