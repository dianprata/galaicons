import { getIcon } from '../index.mjs';

const snippets = { jsx: 'JSX', vue: 'Vue', astro: 'Astro', html: 'HTML' };
export const formats = { svg: 'SVG', ...snippets };
// PNG is an image output, never a code snippet.
export const exportFormats = { svg: formats.svg, png: 'PNG', ...snippets };

function indent(text, spaces) {
  return text.replace(/^/gm, ' '.repeat(spaces));
}

// Only transform our own validated SVG markup. The file and the preview always use the original.
export function iconCode(id, style, options, format) {
  const svg = getIcon(id, style, options);
  if (format === 'svg') return { svg, code: svg };

  const markup = svg
    .replaceAll('<path ', '\n  <path ')
    .replace(/(<g [^>]+>)(.*?)<\/g>/s, (_, group, paths) =>
      '\n  ' + group + paths.replaceAll('\n', '\n  ') + '\n  </g>')
    .replace('</svg>', '\n</svg>');
  let code;
  switch (format) {
    case 'html':
      code = markup.replace('<svg ', '<svg role="img" aria-label="' + id.replaceAll('-', ' ') + '" ');
      break;
    case 'jsx': {
      const name =
        id
          .split('-')
          .map((part) => part[0].toUpperCase() + part.slice(1))
          .join('') + 'Icon';
      const jsx = markup
        .replace(
          / (fill|stroke)-([a-z]+)=/g,
          (_, prefix, attribute) =>
            ' ' + prefix + attribute[0].toUpperCase() + attribute.slice(1) + '=',
        )
        .replace('>', ' {...props}>');
      code = `export default function ${name}(props) {
  return (
${indent(jsx, 4)}
  );
}`;
      break;
    }
    case 'vue':
      code = '<template>\n' + indent(markup, 2) + '\n</template>';
      break;
    case 'astro': {
      // Astro writes separate attributes for inline defaults and a spread. Merge once to allow overrides.
      const end = markup.indexOf('>');
      const defaults = [...markup.slice(0, end).matchAll(/ (\w+)="([^"]+)"/g)]
        .map(([, key, value]) => '  ' + key + ': ' + JSON.stringify(value) + ',')
        .join('\n');
      code = `---
import type { HTMLAttributes } from 'astro/types';
type Props = HTMLAttributes<'svg'>;
const attrs = {
${defaults}
  ...Astro.props,
};
---

<svg {...attrs}>${markup.slice(end + 1)}`;
      break;
    }
    default:
      throw new RangeError('Unknown code format: ' + format);
  }
  return { svg, code };
}
