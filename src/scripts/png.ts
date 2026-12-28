// Draw only the customized SVG. The preview's background and browser zoom stay out of the file.
export async function renderPng(svg: string, size: number): Promise<Blob> {
  if (!Number.isInteger(size) || size < 16 || size > 1024) {
    throw new RangeError('Expected a PNG size from 16 to 1024');
  }
  const image = new Image();
  image.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  await image.decode();

  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const context = canvas.getContext('2d');
  if (!context) throw new Error('Canvas is unavailable');
  context.drawImage(image, 0, 0, size, size);
  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error('Could not encode PNG'));
    }, 'image/png');
  });
}

export async function copyPng(svg: string, size: number): Promise<void> {
  if (
    !navigator.clipboard?.write ||
    typeof ClipboardItem === 'undefined' ||
    ClipboardItem.supports?.('image/png') === false
  ) {
    throw new Error('PNG clipboard is unavailable');
  }
  // Start the write during the user gesture, before the image finishes decoding.
  const png = renderPng(svg, size);
  async function write() {
    await navigator.clipboard.write([new ClipboardItem({ 'image/png': png })]);
  }
  // Observe both failures even if permission is denied before the browser reads the item.
  await Promise.all([png, write()]);
}
