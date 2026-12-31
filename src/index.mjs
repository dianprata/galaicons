import { withSilhouette } from './sets/silhouettes/index.mjs';
import core from './sets/core.mjs';
import move from './sets/move.mjs';
import people from './sets/people.mjs';
import media from './sets/media.mjs';
import transport from './sets/transport.mjs';
import food from './sets/food.mjs';
import education from './sets/education.mjs';
import weather from './sets/weather.mjs';
import developer from './sets/developer.mjs';
import ai from './sets/ai.mjs';
import health from './sets/health.mjs';
import finance from './sets/finance.mjs';
import property from './sets/property.mjs';
import sports from './sets/sports.mjs';
import nature from './sets/nature.mjs';
import design from './sets/design.mjs';
import controls from './sets/controls.mjs';
import studio from './sets/studio.mjs';
import world from './sets/world.mjs';
import life from './sets/life.mjs';
import authentication from './sets/authentication.mjs';
import protection from './sets/protection.mjs';
import connections from './sets/connections.mjs';
import business from './sets/business.mjs';
import charts from './sets/charts.mjs';
import ui from './sets/ui-extra.mjs';
import communication from './sets/comms-extra.mjs';
import travel from './sets/travel-extra.mjs';
import technology from './sets/ai-extra.mjs';
import gaming from './sets/gaming.mjs';
import schedule from './sets/schedule.mjs';
import office from './sets/office.mjs';
import expressions from './sets/expressions.mjs';
import analytics from './sets/analytics.mjs';
import accessibility from './sets/accessibility.mjs';
import fashion from './sets/fashion.mjs';
import cameraKit from './sets/camera-kit.mjs';
import photoEditing from './sets/photo-editing.mjs';
import videoControls from './sets/video-controls.mjs';
import audioControls from './sets/audio-controls.mjs';
import instruments from './sets/instruments.mjs';
import storefront from './sets/storefront.mjs';
import shipping from './sets/shipping.mjs';
import banking from './sets/banking.mjs';
import workplace from './sets/workplace.mjs';
import forms from './sets/forms.mjs';
import gestures from './sets/gestures.mjs';
import timeAlerts from './sets/time-alerts.mjs';
import typesetting from './sets/typesetting.mjs';
import culinary from './sets/culinary.mjs';
import household from './sets/household.mjs';
import classroom from './sets/classroom.mjs';
import mathematics from './sets/mathematics.mjs';
import wildlife from './sets/wildlife.mjs';
import outdoors from './sets/outdoors.mjs';
import clinical from './sets/clinical.mjs';
import athletics from './sets/athletics.mjs';
import sections from './sets/categories.mjs';
import { twoTone } from './sets/two-tone/index.mjs';

import { createRenderer, renderIcon } from './lib/render.mjs';
export { styles } from './lib/styles.mjs';
export { strokeRange } from './lib/render.mjs';
export const categories = Object.fromEntries(
  Object.entries(sections).map(([key, [label, symbol]]) => [key, [label, symbol]]),
);

// Artwork sets can span several categories. Require one placement per drawing
// so an omitted or repeated ID never silently changes the library or its ZIP.
function organize(artwork) {
  /** @type {Map<string, ReturnType<typeof import('./draw.mjs').icon>>} */
  const remaining = new Map();
  for (const item of artwork) {
    if (remaining.has(item.id)) throw new Error('Duplicate artwork: ' + item.id);
    remaining.set(item.id, item);
  }
  const result = [];
  for (const [group, [, , ids]] of Object.entries(sections)) {
    for (const id of ids.trim().split(/\s+/)) {
      const item = remaining.get(id);
      if (!item) throw new Error('Unknown or repeated icon in ' + group + ': ' + id);
      result.push(withSilhouette({ ...item, group }));
      remaining.delete(id);
    }
  }
  if (remaining.size) throw new Error('Missing category for: ' + [...remaining.keys()].join(', '));
  return result;
}

export const icons = organize([
  core, move, people, media, transport, food, education, weather,
  developer, ai, health, finance, property, sports, nature, design,
  controls, studio, world, life,
  authentication, protection, connections, business, charts,
  ui, communication, travel, technology, gaming, schedule, office,
  expressions, analytics, accessibility, fashion,
  cameraKit, photoEditing, videoControls, audioControls, instruments,
  storefront, shipping, banking, workplace,
  forms, gestures, timeAlerts, typesetting,
  culinary, household, classroom, mathematics,
  wildlife, outdoors, clinical, athletics,
].flat());
export const names = icons.map(i => i.id);

// Share the renderer between the complete library and the small sets embedded in pages.
export function artwork(item) {
  const { id, outline, solid, ink } = item;
  return { id, outline, solid, ink, get layers() { return twoTone(item); } };
}

export function drawIcon(item, style, size, color, options = {}) {
  return renderIcon(artwork(item), style, size, color, options);
}

export const getIcon = createRenderer(icons.map(artwork));
