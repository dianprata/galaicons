import type { UiButtonElement } from '@ui-sdk/web/button';

export function downloadBlob(file: Blob, filename: string) {
  const link = document.createElement('a');
  link.download = filename;
  link.href = URL.createObjectURL(file);
  document.body.append(link);
  try {
    link.click();
  } finally {
    link.remove();
    // Allow downloads to start before releasing the temporary URL.
    setTimeout(() => URL.revokeObjectURL(link.href), 30000);
  }
}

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
