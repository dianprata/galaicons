import type { UiColorPickerElement } from '@ui-sdk/web/color-picker';
import type { UiToggleElement } from '@ui-sdk/web/toggle';
import { defaults, defaultColor } from '../lib/icon-settings.mjs';
import { required } from './dom';

export function bindColorPicker(
  picker: UiColorPickerElement,
  onChange: (color: string) => void,
  onCommit?: () => void,
) {
  const output = required('[data-color-value]', picker);
  const trigger = required('ui-popover-trigger button', picker);
  const automatic = picker.querySelector<UiToggleElement>('[data-auto-color]');

  function display(value: string) {
    const auto = value === defaults.color;
    picker.toggleAttribute('data-auto', auto);
    output.textContent = auto ? 'Auto' : value.toUpperCase();
  }

  automatic?.addEventListener('pressedchange', (event) => {
    const value = event.detail.value ? defaults.color : picker.value.toLowerCase();
    display(value);
    onChange(value);
    onCommit?.();
  });

  // The picker normally focuses the color area, which is hidden until the popover opens.
  const label = picker.closest('ui-field')?.querySelector('ui-field-label');
  label?.addEventListener('click', () => trigger.focus());

  picker.addEventListener('valuechange', (event) => {
    const { value, color } = event.detail;
    // The SDK accepts CSS colors, but each exported SVG needs an opaque RGB color.
    if (color.alpha !== 1 || !/^#[\da-f]{6}$/i.test(value)) {
      event.preventDefault();
      return;
    }

    if (automatic) automatic.pressed = false;
    display(value);
    onChange(value.toLowerCase());
  });
  if (onCommit) picker.addEventListener('valuecommit', onCommit);

  return (value: string) => {
    const auto = value === defaults.color;
    picker.value = auto ? defaultColor : value;
    if (automatic) automatic.pressed = auto;
    display(value);
  };
}
