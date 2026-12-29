import { required } from './dom';

const nav = required('#versionNav');
const menu = required('#versionLinks', nav);
const toggle = required<HTMLButtonElement>('#versionToggle', nav);
const current = required('[data-current-version]', nav);
const all = required<HTMLButtonElement>('#toggleReleases', nav);
const entries = Array.from(menu.querySelectorAll('a'), (link) => {
  const article = document.getElementById(link.hash.slice(1))!;
  return { link, article, details: required<HTMLDetailsElement>('details', article) };
});
type Entry = typeof entries[number];
let active: Entry = entries[0];
let frame = 0;

function showCurrent() {
  // Keep the version list in sync without moving the page or interrupting keyboard navigation.
  if (!menu.clientHeight || menu.contains(document.activeElement)) return;
  const link = active.link.getBoundingClientRect();
  const bounds = menu.getBoundingClientRect();
  if (link.top < bounds.top) menu.scrollTop += link.top - bounds.top;
  if (link.bottom > bounds.bottom) menu.scrollTop += link.bottom - bounds.bottom;
}

function track() {
  frame = 0;
  const bottom = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
  const threshold = (toggle.offsetHeight ? nav.offsetHeight : 0) + 30;
  let next = entries[0];
  for (const entry of entries) {
    const top = entry.article.getBoundingClientRect().top;
    if (bottom && top >= 0 && top < innerHeight && entry.link.hash === location.hash) {
      next = entry;
      break;
    }
    if (!bottom && top > threshold) break;
    next = entry;
  }
  if (active === next) return;
  active.link.removeAttribute('aria-current');
  active.article.removeAttribute('data-current');
  active = next;
  current.textContent = active.article.id;
  active.link.setAttribute('aria-current', 'location');
  active.article.setAttribute('data-current', '');
  showCurrent();
}

function schedule() {
  if (!frame) frame = requestAnimationFrame(track);
}

function close() {
  toggle.setAttribute('aria-expanded', 'false');
}
toggle.hidden = all.hidden = false;
toggle.addEventListener('click', () => {
  if (toggle.getAttribute('aria-expanded') === 'true') return close();
  toggle.setAttribute('aria-expanded', 'true');
  if (menu.getBoundingClientRect().bottom > innerHeight) {
    window.scrollBy(0, nav.getBoundingClientRect().top);
  }
  showCurrent();
});
nav.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
    close();
    toggle.focus();
  }
});
function dismiss(event: Event) {
  if (event.target instanceof Node && !nav.contains(event.target)) close();
}
document.addEventListener('pointerdown', dismiss);
document.addEventListener('focusin', dismiss);

function updateAction() {
  const action = entries.every(({ details }) => details.open) ? 'Collapse all' : 'Expand all';
  if (all.textContent !== action) all.textContent = action;
  schedule();
}
all.addEventListener('click', () => {
  close();
  const open = entries.some(({ details }) => !details.open);
  const before = active.article.getBoundingClientRect().top;
  const offset = toggle.offsetHeight ? nav.offsetHeight + 8 : 20;
  for (const { details } of entries) details.open = open;
  // Retain the reader's version as earlier entries change height.
  if (before < 0 || active !== entries[0]) {
    window.scrollBy({ top: active.article.getBoundingClientRect().top - Math.max(before, offset), behavior: 'instant' });
  }
  updateAction();
});

for (const { link, details } of entries) {
  details.addEventListener('toggle', updateAction);
  link.addEventListener('click', (event) => {
    if (event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    // Open before the native fragment jump, even when the same link is used twice.
    details.open = true;
    close();
    requestAnimationFrame(() => required('summary', details).focus({ preventScroll: true }));
    schedule();
  });
}
function openHash() {
  const target = entries.find(({ link }) => link.hash === location.hash);
  if (target && !target.details.open) {
    target.details.open = true;
    target.article.scrollIntoView();
  }
  schedule();
}
window.addEventListener('hashchange', openHash);
for (const event of ['scroll', 'resize', 'pageshow']) window.addEventListener(event, schedule);
// Large text may wrap the two mobile controls onto separate lines.
new ResizeObserver(() => {
  const offset = toggle.offsetHeight ? nav.offsetHeight + 8 : 0;
  document.documentElement.style.setProperty('--versions-offset', offset ? offset + 'px' : '');
  schedule();
}).observe(nav);
openHash();
track();
