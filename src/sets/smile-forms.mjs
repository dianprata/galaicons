import { r } from '../draw.mjs';

// Shared outlines and cutout silhouettes keep the family shape intact when a mark changes.
export const house = 'M3.25 11Q3.25 9 5 7.75L10 4Q12 2.5 14 4L19 7.75Q20.75 9 20.75 11L20.3 16.5Q20 19.6 17 20.25Q12 21.5 7 20.25Q4 19.6 3.7 16.5Z';
export const heart = 'M10 19.9C6.3 17.2 2.75 13.9 2.75 9.3C2.75 4.35 7.9 1.95 11.15 5.6Q12 6.55 12.85 5.6C16.1 1.95 21.25 4.35 21.25 9.3C21.25 13.9 17.7 17.2 14 19.9Q12 21.35 10 19.9Z';
export const camera = 'M6 7C8 7 7.3 3.75 10.4 3.75H13.6C16.7 3.75 16 7 18 7Q21.25 7 21.25 11V15.5Q21.25 18.8 18 19.6Q12 21.3 6 19.6Q2.75 18.8 2.75 15.5V11Q2.75 7 6 7Z';

export const cameraFill = 'M6 6.1C7.4 6.1 7 2.85 10.4 2.85H13.6C17 2.85 16.6 6.1 18 6.1C20.676 6.1 22.15 7.84 22.15 11V15.5Q22.15 19.55 18.22 20.47Q12 22.23 5.78 20.47Q1.85 19.55 1.85 15.5V11C1.85 7.84 3.324 6.1 6 6.1Z';

export const chat = 'M12 3C18.35 3 21.25 5.5 21.25 10.75C21.25 15.8 17.95 18.5 11.4 18.5Q9.25 20.5 6.2 21Q4.7 21.25 5.2 19.8L6 17C3.95 15.75 2.75 13.8 2.75 10.75C2.75 5.5 5.65 3 12 3Z';
export const chatFill = 'M12 2C18.8 2 22.2 5 22.2 10.75C22.2 16.3 18.4 19.4 11.8 19.45Q9.5 21.55 5.95 22Q3.55 22.3 4.25 19.65L4.9 17.4C2.85 15.85 1.8 13.85 1.8 10.75C1.8 5 5.2 2 12 2Z';

export const folder = 'M3 7.5Q3 4 6.5 4H8Q9.5 4 10.5 5.25L11.8 6.75H17.5Q21 6.75 21 10.25V16.25Q21 20.5 16.75 20.5H7.25Q3 20.5 3 16.25Z';
const folderBase = 'V16.25Q21.9 21.4 16.75 21.4H7.25Q2.1 21.4 2.1 16.25Z';
export const folderFill = 'M2.1 7.5Q2.1 3.1 6.5 3.1H8Q10 3.1 11.2 4.55L12.3 5.85H17.5Q21.9 5.85 21.9 10.25' + folderBase;
export const folderPocket = curve => 'M2.1 10.25' + curve + 'H21.9' + folderBase;

const bell = 'M12 2.75C8.2 2.75 5.8 5.6 5.65 9.4C5.5 13 2.9 13.5 3.6 14.85C4.85 17.6 19.15 17.6 20.4 14.85C21.1 13.5 18.5 13 18.35 9.4C18.2 5.6 15.8 2.75 12 2.75Z';
const clapper = 'M8.65 18.75Q12 19.4 15.35 18.75C14.8 22.95 9.2 22.95 8.65 18.75Z';
export function bellFrame(stroke = '', cut = '', ink = '') {
  return [bell + 'M9.25 20.4Q12 23 14.75 20.4' + stroke, [bell + cut, clapper], bell, ink];
}

// Lift the divider for the yearly grid without changing the sheet or binding.
const calendar = r(3, 5, 18, 16, 4) + 'M7.5 2.8V7M16.5 2.8V7';
const sheet = r(2.1, 4.1, 19.8, 17.8, 4.9);
const pins = [r(6.25, 1.9, 2.5, 5.25, 1.25), r(15.25, 1.9, 2.5, 5.25, 1.25)];
export function calendarFrame(stroke, cut, ink = '', yearly = false) {
  const curve = yearly ? 'Q12 11.5 ' : 'Q12 13.5 ';
  const divider = 'M3 9.25' + curve + '21 9.25';
  const header = 'M3 9.25V9a4 4 0 0 1 4-4H17a4 4 0 0 1 4 4v.25' + curve + '3 9.25Z';
  const seam = yearly
    ? 'M5.4 8.25Q12 9.6 18.6 8.25C19.9 8 20.3 9.9 19 10.2Q12 11.6 5 10.2C3.7 9.9 4.1 8 5.4 8.25Z'
    : 'M5.6 9Q12 11.8 18.4 9C19.7 8.45 20.4 10.25 19.2 10.8Q12 14 4.8 10.8C3.6 10.25 4.3 8.45 5.6 9Z';
  return [calendar + divider + stroke, [sheet + seam + cut, ...pins], header, ink];
}

// These marks fit the narrow band between the smiling seam and the base.
// Keep their stems fixed so a heavy outline cannot swallow the counters.
export const compactPlus =
  'M11.2 14.1a.8 .8 0 0 1 1.6 0v1.1h1.1a.8 .8 0 0 1 0 1.6h-1.1v1.1a.8 .8 0 0 1-1.6 0v-1.1h-1.1a.8 .8 0 0 1 0-1.6h1.1Z';
export const compactCross =
  'M10.6 13.6 12 15 13.4 13.6a.75 .75 0 0 1 1 1L13 16l1.4 1.4a.75 .75 0 0 1-1 1L12 17l-1.4 1.4a.75 .75 0 0 1-1-1L11 16l-1.4-1.4a.75 .75 0 0 1 1-1Z';
export const compactCheck =
  'M8.25 16.2a.85 .85 0 0 1 1.2-1.2l1.7 1.7 3.4-3.4a.85 .85 0 0 1 1.2 1.2l-4 4q-.6 .6-1.2 0Z';
