import { toast } from '@ui-sdk/web/toast';
import { defaults, sameSettings, type IconSettings } from '../lib/icon-settings.mjs';
import { downloadBlob, required } from './dom.ts';

export async function downloadZip(
  filename: string,
  settings: IconSettings,
  selection?: Iterable<{ id: string; style: string }>,
) {
  // Keep the user's choices even if they change while the exporter loads.
  const options = { ...settings };
  const picks = selection && Array.from(selection, ({ id, style }) => ({ id, style }));
  const { catalogZip, variantZip } = await import('./zip.ts');
  const archive = picks ? variantZip(picks, options) : catalogZip(options);
  downloadBlob(new Blob([archive], { type: 'application/zip' }), filename);
}

export function bindDownloadAll(getSettings: () => IconSettings) {
  // Keep the static download for the original collection and for browsers without JavaScript.
  required('#all').addEventListener('click', async (event) => {
    const settings = getSettings();
    if (sameSettings(settings, defaults)) return;
    event.preventDefault();
    try {
      await downloadZip('galaicons-custom.zip', settings);
    } catch {
      toast.error('Could not export all icons. Try a smaller selection.');
    }
  });
}
