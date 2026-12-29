import { getIcon } from '../index.mjs';
import { formatCode } from './format-code.mjs';
export { formats, exportFormats } from './format-code.mjs';

export function iconCode(id, style, options, format) {
  return formatCode(id, getIcon(id, style, options), format);
}
