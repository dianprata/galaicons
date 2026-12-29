import { defaults, readSettings, SETTINGS_KEY } from '../lib/icon-settings.mjs';

// Pages without a customizer read saved options on demand to stay in sync across tabs.
export function savedSettings() {
  try {
    return readSettings(localStorage.getItem(SETTINGS_KEY));
  } catch {
    return defaults;
  }
}
