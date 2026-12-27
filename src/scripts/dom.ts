import type { UiButtonElement } from '@ui-sdk/web/button';

export function action(selector: string, handler: () => void) {
  const button = required<UiButtonElement>(`ui-button:has(> ${selector})`);
  button.addEventListener('action', handler);
  return button;
}

export function required<T extends Element = HTMLElement>(
  selector: string,
  root: ParentNode = document,
): T {
  const element = root.querySelector<T>(selector);
  if (!element) throw new Error('Missing element: ' + selector);
  return element;
}
