import { c, layeredIcon, r } from '../draw.mjs';
import { diagonal, dots, h, v } from './studio-common.mjs';

const audio = (id, terms, ...art) => layeredIcon(id, 'audio', terms, ...art);
const instrument = (id, terms, ...art) => audio(id, terms + ' musical instrument alat musik', ...art);

// Portable stereo. The lower edge bows gently between the two cones.
const caseBody = 'M2.5 11Q2.5 7 6.5 7H17.5Q21.5 7 21.5 11V16Q21.5 20 17.5 20.5Q12 21.25 6.5 20.5Q2.5 20 2.5 16Z';
const caseFill = 'M1.5 11Q1.5 6 6.5 6H17.5Q22.5 6 22.5 11V16Q22.5 21 17.5 21.5Q12 22.25 6.5 21.5Q1.5 21 1.5 16Z';
const handle = 'M6.5 7V5Q6.5 3 8.5 3H15.5Q17.5 3 17.5 5V7';
const handleFill = 'M5.5 7V5Q5.5 2 8.5 2H15.5Q18.5 2 18.5 5V7H16.5V5Q16.5 4 15.5 4H8.5Q7.5 4 7.5 5V7Z';
const cones = c(7.5, 14.75, 2.5) + c(16.5, 14.75, 2.5);
const tuner = h(9.75, 10.25, 4.5, 1.75);

// Gramophone horn seen from one side. Its lip tilts toward the listener.
const cabinet = r(3, 15.25, 17, 5.75, 2);
const drawer = h(9, 18.125, 5, 1.75);
const horn = 'M14.5 3C12 5.75 8.5 7.25 5 7.25V10.5Q10.5 10 19 12.25Z';
const lip = 'M14.5 3C17 .75 23.5 11 20 12.25C17.25 13.25 12 4.5 14.5 3Z';
const pipe = 'M5 7.25Q2.5 7.25 2.5 9.5Q2.5 10.75 4.5 12.25L8.5 15.25';
const bell = 'M13 2.75C10.5 5.25 7.5 6.25 4.75 6.25C1 6.25 .75 10.75 3.5 12.75L6.5 15H13L8 11.5Q13.5 11.5 18.5 13Q11.5 7.75 13 2.75Z';
const hornFill = 'M14.75 2C18.25 .25 24.5 10.5 21.25 12.25C17.75 14 11.5 3.75 14.75 2Z';

// Pendulum extends past the housing, with a wide sliding weight.
const tempo = 'M17.5 11L19.75 18.5Q20.5 21 18 21H6Q3.5 21 4.25 18.5L8.5 4.5Q9 3 10.5 3H13.5Q15 3 15.5 4.5L16 6';
const tempoCase = 'M19.75 18.5Q20.5 21 18 21H6Q3.5 21 4.25 18.5L8.5 4.5Q9 3 10.5 3H13.5Q15 3 15.5 4.5Z';
const tempoFill = 'M19 13.75L20.75 18Q22 22 18 22H6Q2 22 3.25 18L7.5 4.5Q8 2 10.5 2H13.5Q14.5 2 14.5 4L11 9Q10.5 9.75 11.5 10.25L12 10.5L10 13.5A2.125 2.125 0 0 0 13.5 15.25L15.5 12.5L17.25 13.75Q18 14.25 19 13.75Z';
const pendulum = 'M12 14.25L20.25 2.75M13.5 8L17.75 11M8.75 17.5H15.25';
const weight = diagonal(13.5, 8, 17.75, 11, 1.25);
const tine = 'M7 3V10A5 5 0 0 0 17 10V3';
const tineFill = 'M5.5 3.25a1.5 1.5 0 0 1 3 0V10a3.5 3.5 0 0 0 7 0V3.25a1.5 1.5 0 0 1 3 0V10a6.5 6.5 0 0 1-13 0Z';
const forkFoot = c(12, 20, 1.625);

// The note sits below the folded corner.
const page = 'M13.25 2.5H8.5Q4 2.5 4 7V17Q4 21.5 8.5 21.5H15.5Q20 21.5 20 17V9.25Q20 8 19 7L15.5 3.5Q14.5 2.5 13.25 2.5Z';
const corner = 'M13.5 2.5V6.25Q13.5 9 16.25 9H20';
const paper = 'M12.25 1.5H8.5Q3 1.5 3 7V17Q3 22.5 8.5 22.5H15.5Q21 22.5 21 17V10H16.25Q12.25 10 12.25 6Z';
const fold = 'M14.25 2.25V6Q14.25 8 16.25 8H20.25Z';
const noteHead = c(10.125, 15.625, 2.25);
const flag = 'M12.375 15.625V10.5L15.75 12.25';
const noteHole = 'M12.25 9.5Q11.25 9 11.25 10.25V13A2.875 2.875 0 1 0 13.25 15.75V12L15 13a1 1 0 0 0 1-1.75Z';

// Draw the clef ribbon and the crossing stem as separate fills.
const curl = 'M10.5 14Q9.25 10.75 13.5 10.75C19.75 10.75 18 18 12.25 18C7 18 4.5 13 9.5 9.5L13.75 6.5Q16 4.75 13.5 2.75';
const stem = 'M13.5 2.75Q10.25 4.25 11 7.5L14 18.5C15.25 22.25 10 22.25 10 21';
const curlFill = 'M9.5 14.5C6.5 8 19 7.75 18.25 13.5C17.75 21.5 5 20.5 5.75 13.25C6 9 11.25 7.5 13.25 5.5Q14.5 4.5 12.75 3.5Q12 2.5 13.5 1.75C16.5 2.5 17.25 6 14.25 7.25C13 8.5 8 10.5 8 13.5C8 18.25 16.25 18 16.25 13.5C16.25 11.25 10.75 10.75 11.5 13.75Q11 15.75 9.5 14.5Z';
const stemFill = 'M13.5 1.75Q8.75 3.5 10 8L13 19C13.25 20.5 11.25 21 10.75 20A1.125 1.125 0 0 0 8.75 21C10.5 24 16.25 22.5 15 18.5L12 7.25Q11.25 4.75 14 3.5Z';

// Piano keys meet the case at each end. The black keys extend only halfway.
const keys = r(2.5, 4, 19, 16, 3.5);
const blackKeys = r(5.5, 4, 3.5, 9, 1.25) + r(15, 4, 3.5, 9, 1.25);
const keyLines = 'M7.25 13V20M12 4V20M16.75 13V20';
const keysFill = r(1.5, 3, 21, 18, 4.5) +
  'M5.5 6Q5.5 5 6.5 5H8Q9 5 9 6V12Q9 13 8 13V21H6.5V13Q5.5 13 5.5 12Z' +
  'M15 6Q15 5 16 5H17.5Q18.5 5 18.5 6V12Q18.5 13 17.5 13V21H16V13Q15 13 15 12Z' +
  'M11.25 21V5.75a.75.75 0 0 1 1.5 0V21Z';

// Both guitars use the same neck angle. The acoustic has opposing bouts,
// the electric has a cutaway and an offset pair of horns.
const acoustic = 'M7.5 10C8.75 5.75 12.25 5.5 15.25 8.75C18.5 11.75 18.25 15.25 14 16.5Q13 16.75 12.75 18C11.25 23.5 6.5 22 4 19.75C1.5 17 1 12.5 6 11.25Q7.25 11 7.5 10Z';
const wood = 'M6.5 9.75C8 4.5 12.75 4.25 16 8C19.75 11.25 19.5 16 14.25 17.5L13.75 18.25C12.25 24.75 6 23.25 3.25 20.5C.5 17.75-.75 11.75 5.75 10.25Z';
const soundHole = c(11.25, 12.75, 2.125);
const bridge = 'M6.25 15.75L8.25 17.75';
const saddle = diagonal(6.25, 15.75, 8.25, 17.75, 1);
const neck = 'M15.25 8.75L18.75 5.25';
const head = diagonal(18.75, 5.25, 20.75, 3.25, 1.625);
const electric = 'M16.5 11C16 14 20 11.75 19 14C17.5 17.25 13 15 11 19C9.25 22.5 6 21.75 4 19.75C2 17.75 1.5 14.75 4.75 13Q7 12 7.25 9.5Q7.5 5.75 11.75 5Q13.25 4.75 12.5 6.25Q11.25 9 13.25 9L19.5 2.75L21.25 4.5Z';
const electricFill = 'M17.5 11.5Q17.25 12.5 19.25 12C22.5 11.25 19.75 16.25 17.25 16.75Q13 17.25 11.75 19.5C9.75 23.75 5.75 23 3.25 20.5C.75 18 .5 14.25 4.25 12.25Q6 11.5 6.25 9.25Q6.5 5.25 11 4.25Q14.75 3.5 13.5 6.25Q12.25 9.25 14 7.5L19 2Q19.75 1.25 20.5 2L22 3.5Q22.75 4.25 22 5Z';
const pickups = diagonal(9.75, 12.25, 11.75, 14.25, 1) + diagonal(6.75, 15.25, 8.75, 17.25, 1);
const violin = 'M10 7C6 7 4.75 9.25 6 11Q8 13 5.25 14.75C2.25 17.25 4.25 21.5 10 21.5S17.75 17.25 14.75 14.75Q12 13 14 11C15.25 9.25 14 7 10 7Z';
const fiddle = 'M10 6C5 6 3.5 9 5.25 11.5Q6.5 13 4.5 14C.75 17 3.25 22.5 10 22.5S19.25 17 15.5 14Q13.5 13 14.75 11.5C16.5 9 15 6 10 6Z';
const fingerboard = 'M10 2.5V14.5M8 4H12M8.5 17.75H11.5';
const bow = 'M20 3Q18.5 12 20 21';
const bowFill = 'M18.75 3.5a1.25 1.25 0 0 1 2.5 0Q20 12 21.25 20.5a1.25 1.25 0 0 1-2.5 0Q17.25 12 18.75 3.5Z';
const harp = 'M4 6C8 2 12 9.75 18.25 3.5Q20.5 1.5 20.5 4.5V18Q20.5 21 17.5 21H16Q13.75 21 12.5 19L4 8.5Q3 7 4 6Z';
const strings = 'M8 5.5V13.5M12 6V18.5M16 5.25V21';
const harpFrame = 'M3 5C7 1 12.5 8.25 17.5 2.75Q21.5-.75 21.5 4.5V18Q21.5 22 17.5 22H16Q13 22 11.5 20L3 9.5Q1.25 7 3 5ZM6 8L15 18.75Q16 19.75 18 19V6Q14.75 9 9 7.25Q4.25 5.75 6 8Z';

// Brass and reed instruments.
const flare = 'M2.5 9H13Q16 9 19 6Q21 4 21 6.75V15.25Q21 18 19 16Q16 13 13 13H7';
const brass = 'M2.75 7.75H12Q15.5 7.75 18.25 5Q22 1.75 22 6.75V15.25Q22 20.25 18.25 17Q15.5 14.25 12 14.25H8Q5.5 14.25 5.5 12.25V10.25H2.75a1.25 1.25 0 0 1 0-2.5Z';
const tubing = 'M7 9Q2 9 2 14T7 19H12Q15 19 15 16V13.25';
const slide = 'M7 7.75Q1.5 7.75 1.5 14T7 20.25H12Q16.25 20.25 16.25 16V13H14V16Q14 17.75 12 17.75H7Q4 17.75 4 14T7 10.25Z';
const valves = 'M7 5V9M10.5 5V9M14 5V9';
const pistons = [7, 10.5, 14].map(x => v(x, 4, 5, 2)).join('');
const saxophone = 'M2.5 5L5 3.5Q10.5 .75 10.5 6V14.5a1.875 1.875 0 0 0 3.75 0Q14.25 12 13 10.5Q12.25 9.5 13.75 9.5H20.75Q22.25 9.5 21.25 10.75Q19.5 13 19.5 15A7 7 0 0 1 5.5 15V7.5';
const saxBody = 'M2.25 4L5.5 2.5Q11 0 11 6V14.5a1.25 1.25 0 0 0 2.5 0Q13.5 12.5 12.25 11Q10.5 8.5 13.5 8.5H20.75Q24 8.5 22 11.25Q20 13.25 20 15A7.5 7.5 0 0 1 5 15V6L3.25 6.25a1.25 1.25 0 0 1-1-2.25Z';
const toneHoles = dots([[8, 7.25], [8, 11], [8, 14.75]], 1);
const saxRim = h(11.75, 9.5, 10.75, 2.5);

// Percussion.
const drumBody = 'M2.5 9V17C2.5 22.75 21.5 22.75 21.5 17V9';
const skin = 'M2.5 9C2.5 4.25 21.5 4.25 21.5 9S2.5 13.75 2.5 9Z';
const lacing = 'M3 18L7.5 12.25L12 21L16.5 12.25L21 18';
const sticks = 'M9 9L3.5 3M15 9L20.5 3';
const drumFill = 'M1.5 11.5V17C1.5 24 22.5 24 22.5 17V11.5Q19 14 12 14T1.5 11.5Z';
const laceHoles = 'M4 14.25L7.25 15.25L4 18.5ZM9.5 15.5H14.5L12 20ZM16.75 15.25L20 14.25V18.5Z';
const drumHead = 'M2 9C2 8.25 2.75 7.5 4 7L7.125 10.5a2.5 2.5 0 0 0 3.75-3.25L9 5.5Q12 5 15 5.5L13.125 7.25a2.5 2.5 0 0 0 3.75 3.25L20 7C21.25 7.5 22 8.25 22 9C22 13.25 2 13.25 2 9Z';
const mallets = [diagonal(9, 8.75, 3.5, 3, 1.125), diagonal(15, 8.75, 20.5, 3, 1.125)];
const shells = 'M5 3C.5 4.75 2.25 14 7.75 13S10.75 1 5 3ZM19 3C23.5 4.75 21.75 14 16.25 13S13.25 1 19 3Z';
const rattles = 'M4.75 2C-.75 4 .75 16 8.25 14C15.5 12 11-.25 4.75 2ZM19.25 2C24.75 4 23.25 16 15.75 14C8.5 12 13-.25 19.25 2Z';
const grips = 'M7.75 13L10 21M16.25 13L14 21';
const handles = [diagonal(7.75, 13, 10, 21, 1.375), diagonal(16.25, 13, 14, 21, 1.375)];
const bands = 'M2.75 9.25L10.25 6.5M13.75 6.5L21.25 9.25';
const stripes = diagonal(4, 8.75, 9, 7, 1) + diagonal(15, 7, 20, 8.75, 1);
const rim = c(12, 12, 8.5);
const jingles = [[12, 4], [19.375, 7.75], [19.375, 16.25], [12, 20], [4.625, 16.25], [4.625, 7.75]];
const bells = dots(jingles, 2);
const tambourineFill = 'M9.5 3.75A2.5 2.5 0 0 1 14.5 3.75Q16.25 4.25 18 5.25A2.75 2.75 0 0 1 21 10Q21.5 12 21 14A2.75 2.75 0 0 1 18 18.75Q16.25 19.75 14.5 20.25A2.5 2.5 0 0 1 9.5 20.25Q7.75 19.75 6 18.75A2.75 2.75 0 0 1 3 14Q2.5 12 3 10A2.75 2.75 0 0 1 6 5.25Q7.75 4.25 9.5 3.75Z';
const tambourine = 'M14 4.25Q16.5 4.5 18.25 6.25M20 10Q20.75 12 20 14M18.25 17.75Q16.5 19.5 14 19.75M10 19.75Q7.5 19.75 5.75 17.75M4 14Q3.25 12 4 10M5.75 6.25Q7.5 4.5 10 4.25';
const poles = 'M4 5.5V21.5M20 2.5V21.5';
const bars = 'M2.5 8L21.5 4M2.5 19H21.5';
const bamboo = 'M9 6.75V11M15 5.5V9';
const tubes = 'M7.25 19V11.75L10.75 10V19ZM13.25 19V9.75L16.75 8V19Z';
const chimes = 'M7.5 19V12L10.5 10.5V19M13.5 19V10L16.5 8.5V19';
const stand = 'M2.5 3.5Q12 5 21.5 3.5M4 4V20.5M20 4V20.5M2.5 20.5H5.5M18.5 20.5H21.5';
const supports = 'M2.5 2.5Q12 4 21.5 2.5a1 1 0 0 1 0 2H21V20H19V5Q12 5.75 5 5V20H3V4.5H2.5a1 1 0 0 1 0-2Z';
const brackets = 'M9 4.25V8.5M15 4.25V8.5';
const disc = c(12, 13.5, 5.75);
const boss = c(12, 13.5, 1.875);

export default [
  audio('boombox', 'radio kaset portabel stereo portable cassette player speakers tape deck pemutar musik pengeras suara',
    caseBody + handle + cones, [caseFill + cones + tuner, handleFill],
    { light: caseBody, dark: cones + tuner +
      'M5.5 6.056V5Q5.5 2 8.5 2H15.5Q18.5 2 18.5 5V6.056Q18.028 6 17.5 6H16.5V5Q16.5 4 15.5 4H8.5Q7.5 4 7.5 5V6H6.5Q5.972 6 5.5 6.056Z' }, tuner),
  audio('gramophone', 'gramofon phonograph vintage record player vinyl turntable horn pemutar piringan hitam antik',
    cabinet + pipe + 'M5 7.25Q10 7.25 14.5 3M13 15.25L6.25 10.5Q12.5 10.5 19 12.25' + lip,
    [r(2, 14.5, 19, 7.5, 2.75) + drawer, bell, hornFill],
    { light: [horn, cabinet], dark: [lip + drawer, 'M5 6.5C1.5 6.5 .5 10.25 4 12.75L7.5 15.25H13L6.25 10.5Q4 9 5 8Z'] }, drawer),
  audio('metronome', 'metronom tempo rhythm bpm beat practice music timing irama ketukan latihan musik',
    tempo + pendulum, [tempoFill + h(8, 18.5, 8, 1.75), diagonal(12, 14.25, 20.25, 2.75, .875), diagonal(14.875, 8.375, 18.25, 10.75, 1)],
    { light: tempoCase, dark: weight, darkStroke: 'M12 14.25L20.25 2.75M8.75 17.5H15.25' }),
  audio('tuning-fork', 'garpu tala pitch frequency tuner vibration resonance music frekuensi nada getaran resonansi musik',
    tine + 'M12 15V20', [tineFill, v(12, 14, 7, 2.75), c(12, 20, 2.25)],
    { light: tineFill, dark: [v(12, 14, 7, 2.25), c(12, 20, 2)] }, forkFoot),
  audio('sheet-music', 'partitur musik score notation notes paper file document lembar notasi lagu dokumen',
    page + corner + flag, paper + noteHole + fold, { light: page, dark: [fold, noteHead], darkStroke: flag }, noteHead),
  audio('treble-clef', 'kunci g music notation staff score pitch symbol notasi musik paranada simbol nada',
    curl + stem, [curlFill, stemFill], { light: stemFill, dark: curlFill }),
  instrument('piano', 'piano keyboard keys grand upright digital synthesizer tuts kibor',
    keys + keyLines, keysFill, { light: keys, dark: [blackKeys, v(7.25, 11, 9, 1.75) + v(12, 4, 16, 1.75) + v(16.75, 11, 9, 1.75)] }, blackKeys),
  instrument('guitar', 'gitar akustik acoustic strings classical strum folk senar petik klasik',
    acoustic + bridge + neck + soundHole, [wood + soundHole + saddle, diagonal(15.25, 8.75, 20, 4, 1.5), head],
    { light: wood, dark: [soundHole + saddle, head], darkStroke: neck }, head),
  instrument('electric-guitar', 'gitar listrik rock metal band electric guitar strings amplifier senar elektrik',
    electric + 'M9.75 12.25L11.75 14.25M6.75 15.25L8.75 17.25', electricFill + pickups,
    { light: electricFill, dark: [pickups, diagonal(13, 11, 20.5, 3.5, 1.375)] }),
  instrument('violin', 'biola fiddle viola strings bow classical orchestra gesek senar busur orkestra klasik',
    violin + fingerboard + bow, [fiddle + v(10, 9, 6, 2) + h(7.5, 17.75, 5, 2), v(10, 1.5, 6), h(7.25, 4, 5.5, 2), bowFill],
    { light: fiddle, darkStroke: fingerboard + bow }),
  instrument('harp', 'harpa strings lyre celtic classical orchestra kecapi senar petik orkestra klasik',
    harp + strings, [harpFrame, v(9, 6, 7.5, 1.75), v(12, 6, 11.5, 1.75), v(15, 6, 14.5, 1.75)],
    { lightStroke: strings, dark: harpFrame }),
  instrument('trumpet', 'trompet terompet brass horn jazz valves marching band tiup logam katup',
    flare + tubing + valves, [brass + h(7.5, 10.875, 7, 1.75), slide, pistons],
    { light: brass, dark: [slide, pistons, h(1.5, 9, 7, 2.5)] }),
  instrument('saxophone', 'saksofon sax jazz reed alto tenor woodwind tiup buluh',
    saxophone, saxBody + toneHoles, { light: saxBody, dark: toneHoles + saxRim }, toneHoles),
  instrument('drum', 'tambur snare percussion beat rhythm drumsticks band perkusi genderang pukul ketukan irama',
    skin + drumBody + lacing + sticks, [drumFill + laceHoles, drumHead, ...mallets],
    { light: drumHead, dark: [drumFill + laceHoles, ...mallets] }),
  instrument('maracas', 'marakas shaker rattle pair percussion rhythm latin perkusi kocok irama',
    shells + grips + bands, [rattles + stripes, ...handles],
    { light: rattles, dark: [stripes, ...handles] }),
  instrument('tambourine', 'tamborin hand percussion jingles ring rhythm perkusi simbal gemerincing irama',
    tambourine + bells, tambourineFill + c(12, 12, 5.5) + dots(jingles, 1),
    { light: rim + c(12, 12, 5.5), dark: bells }),
  instrument('angklung', 'angklung bamboo sundanese indonesia west java traditional percussion bambu sunda jawa barat tradisional perkusi',
    poles + bars + bamboo + chimes, [v(4, 4.5, 18, 2), v(20, 1.5, 21, 2), diagonal(2.5, 8, 21.5, 4, 1), h(1.5, 19, 21, 2), tubes, v(9, 6, 7, 1.75) + v(15, 5, 7, 1.75)],
    { lightStroke: poles + bars + bamboo, dark: tubes }),
  instrument('gong', 'gong gamelan suspended percussion cymbal traditional indonesia perkusi pukul tradisional gantung',
    stand + brackets + disc + boss, [supports, h(1.5, 20.5, 5), h(17.5, 20.5, 5), v(9, 4, 5, 2), v(15, 4, 5, 2), c(12, 13.5, 6.5) + boss],
    { light: disc, dark: boss, darkStroke: stand + brackets }),
];
