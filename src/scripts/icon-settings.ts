import type { UiColorPickerElement } from '@ui-sdk/web/color-picker';
import type { UiSelectElement } from '@ui-sdk/web/select';
import type { UiSliderElement } from '@ui-sdk/web/slider';
import { defaults, type IconSettings } from '../lib/icon-settings.mjs';
import { required } from './dom';
import { bindColorPicker } from './color';

export function loadEditorControls() {
  // Keep the activation listeners until registration succeeds.
  void import('./editor-controls').catch((error) => console.error(error));
}

// The inline panel and the dialog have separate values but share the exact same controls.
export function bindIconSettings(
  prefix: string,
  onChange: (value: IconSettings) => void,
  onCommit?: () => void,
) {
  const size = required<UiSelectElement>('#' + prefix + 'size');
  const picker = required<UiColorPickerElement>('#' + prefix + 'color');
  const stroke = required<UiSliderElement>('#' + prefix + 'stroke');
  const opacity = required<UiSliderElement>('#' + prefix + 'opacity');
  let value: IconSettings = defaults;

  // The SDK upgrades properties set before registration. Start fetching on press
  // so both controls are ready during the editor's opening transition.
  const owner = picker.closest('ui-dialog, ui-collapsible');
  if (owner && !customElements.get('ui-color-picker')) {
    const trigger = prefix ? '#customize' : 'ui-dialog-trigger[for="detail"]';
    const events = new AbortController();
    void customElements.whenDefined('ui-color-picker').then(() => events.abort());
    const onPress = (event: Event) => {
      if (event.target instanceof Element && event.target.closest(trigger)) loadEditorControls();
    };
    document.addEventListener('pointerdown', onPress, { capture: true, signal: events.signal });
    owner.addEventListener('openchange', loadEditorControls, { signal: events.signal });
  }

  stroke.format = { minimumFractionDigits: 1, maximumFractionDigits: 1 };
  opacity.format = { style: 'unit', unit: 'percent' };

  function change(update: Partial<IconSettings>) {
    value = { ...value, ...update };
    onChange(value);
  }
  size.addEventListener('valuechange', (event) => {
    change({ size: Number(event.detail.value) });
    onCommit?.();
  });
  stroke.addEventListener('valuechange', (event) => {
    change({ strokeWidth: Number(event.detail.value) });
  });
  opacity.addEventListener('valuechange', (event) => {
    change({ opacity: Number(event.detail.value) / 100 });
  });
  const setColor = bindColorPicker(picker, (color) => change({ color }), onCommit);
  if (onCommit) {
    stroke.addEventListener('valuecommit', onCommit);
    opacity.addEventListener('valuecommit', onCommit);
  }

  function setStrokeDisabled(disabled: boolean) {
    if (stroke.disabled !== disabled) stroke.disabled = disabled;
  }

  function set(next: IconSettings, disabled: boolean) {
    // Property writes update SDK controls without emitting user change events.
    value = next;
    size.value = String(next.size);
    setColor(next.color);
    setStrokeDisabled(false);
    stroke.value = next.strokeWidth;
    opacity.value = Math.round(next.opacity * 100);
    setStrokeDisabled(disabled);
  }
  return { set, setStrokeDisabled, focus: () => required('button', size).focus() };
}
