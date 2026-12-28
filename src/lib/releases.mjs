// Release notes are text, not trusted HTML. Only emit formatting used by CHANGELOG.md.
function inline(text) {
  return text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
    .replace(/`([^`]+)`|\*\*([^*]+)\*\*/g, (_, code, bold) =>
      code === undefined ? `<strong>${bold}</strong>` : `<code>${code}</code>`,
    );
}

function notes(lines) {
  const blocks = [];
  const items = [];
  function flushList() {
    if (!items.length) return;
    blocks.push('<ul>' + items.map((text) => `<li>${inline(text)}</li>`).join('') + '</ul>');
    items.length = 0;
  }
  for (const line of lines) {
    if (/^[-*] /.test(line)) {
      items.push(line.slice(2));
    } else if (items.length && /^  +\S/.test(line)) {
      items[items.length - 1] += ' ' + line.trim();
    } else {
      flushList();
      if (line.startsWith('### ')) blocks.push(`<h3>${inline(line.slice(4))}</h3>`);
      else if (line.trim()) blocks.push(`<p>${inline(line)}</p>`);
    }
  }
  flushList();
  return blocks.join('');
}

// tools/version.mjs prepends releases, including multiple versions on the same day.
export function parseReleases(markdown) {
  const releases = [];
  for (const section of markdown.split(/^##[ \t]+/m).slice(1)) {
    const release = section.match(/^(\d+\.\d+\.\d+(?:-[\w.-]+)?) - (\d{4}-\d{2}-\d{2})(?:\r?\n|$)/);
    if (!release) continue;
    const [heading, version, date] = release;
    const lines = section.slice(heading.length).trim().split(/\r?\n/);
    const counts = /^[\d,]+ icons · [\d,]+ categories · [\d,]+ SVGs$/.test(lines[0]) ? lines[0] : '';
    releases.push({ version, date, counts, html: notes(counts ? lines.slice(1) : lines) });
  }
  return releases;
}
