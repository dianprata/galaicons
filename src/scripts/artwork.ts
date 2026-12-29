import { createRenderer } from '../lib/render.mjs';

type Renderer = typeof import('../index.mjs').getIcon;
let render: Renderer;

export function setRenderer(renderer: Renderer) {
  render = renderer;
}

// The full gallery supplies its own renderer. Other editors use just the drawings
// shipped with that page, including alternate styles and related icons.
export const getIcon: Renderer = (...args) => {
  if (!render) {
    const data = document.getElementById('page-artwork');
    if (!data?.textContent) throw new Error('Missing page artwork');
    render = createRenderer(JSON.parse(data.textContent));
  }
  return render(...args);
};
