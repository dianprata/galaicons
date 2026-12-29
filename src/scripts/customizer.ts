import { toast } from '@ui-sdk/web/toast';
import {
  SETTINGS_KEY,
  defaults,
  luminance,
  readSettings,
  sameSettings,
  type IconSettings,
} from '../lib/icon-settings.mjs';
import { action, required } from './dom';
import { bindIconSettings, loadEditorControls } from './icon-settings';

export function bindCustomizer() {
  const grid = required('#tiles');
  const trigger = required('#customize');
  const indicator = required('#customIndicator');
  const controls = bindIconSettings('global-', render, save);
  const reset = action('#resetGlobal', () => {
    const restoreFocus = reset.contains(document.activeElement);
    apply(defaults);
    save();
    if (restoreFocus) controls.focus();
  });
  let settings: IconSettings = defaults;
  let solid = false;
  let temporary = false;

  function render(next: IconSettings) {
    settings = next;
    const active = !sameSettings(settings, defaults);
    reset.disabled = indicator.hidden = !active;
    trigger.toggleAttribute('data-active', active);
    const auto = settings.color === defaults.color;
    indicator.style.backgroundColor = auto ? '' : settings.color;
    trigger.title = active
      ? `Customize all icons · ${settings.size} px · ${auto ? 'Auto' : settings.color.toUpperCase()}`
      : 'Customize all icons';

    // Inherited CSS properties update visible cards and any cards reinserted after filtering.
    // Do not regenerate hundreds of SVG paths during a slider or color drag.
    grid.style.setProperty('--glyph-color', auto ? '' : settings.color);
    grid.style.setProperty('--glyph-zoom', String(Math.sqrt(settings.size / defaults.size)));
    grid.style.setProperty('--glyph-stroke', String(settings.strokeWidth));
    grid.style.setProperty('--glyph-opacity', String(settings.opacity));
    const brightness = auto ? null : luminance(settings.color);
    grid.toggleAttribute('data-dark-ink', brightness !== null && brightness < 0.14);
    grid.toggleAttribute('data-light-ink', brightness !== null && brightness > 0.29);
  }

  function apply(next: IconSettings) {
    controls.set(next, solid);
    render(next);
  }

  function load() {
    if (temporary) return;
    let raw: string | null = null;
    try {
      raw = localStorage.getItem(SETTINGS_KEY);
    } catch {
      temporary = true;
    }
    apply(temporary ? settings : readSettings(raw));
  }

  function save() {
    if (!temporary) {
      try {
        if (sameSettings(settings, defaults)) localStorage.removeItem(SETTINGS_KEY);
        else localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
        return;
      } catch {
        temporary = true;
      }
    }
    toast.info('Icon settings will only last on this page. Allow site storage to save them.', {
      id: 'customizer-storage',
      duration: 6000,
    });
  }

  load();
  // Make it easy to restore visibility after saving zero opacity.
  if (settings.opacity === 0) {
    // A programmatic open does not emit the SDK's openchange event.
    loadEditorControls();
    required<HTMLElementTagNameMap['ui-collapsible']>('#customizer').open = true;
  }
  window.addEventListener('storage', (event) => {
    if (event.key === SETTINGS_KEY || event.key === null) load();
  });
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) load();
  });
  return {
    getSettings: () => settings,
    setSolid(value: boolean) {
      solid = value;
      controls.setStrokeDisabled(solid);
    },
  };
}
