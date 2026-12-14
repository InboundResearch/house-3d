import { DataArrayTexture, LinearFilter, LinearMipmapLinearFilter, RepeatWrapping, SRGBColorSpace, Texture } from 'three';

async function decodeImage(response) {
  const blob = await response.blob();
  try {
    if (typeof createImageBitmap === 'function') return await createImageBitmap(blob);
  } catch {
    // Some WebKit versions can display images that their bitmap decoder rejects.
  }
  const url = URL.createObjectURL(blob);
  try {
    const image = new Image();
    await new Promise((resolve, reject) => {
      image.onload = resolve;
      image.onerror = () => reject(new Error('The browser could not decode the house textures.'));
      image.src = url;
    });
    return image;
  } finally {
    URL.revokeObjectURL(url);
  }
}

// The WebP stores one tile per layer. Separate GPU layers can repeat and mipmap
// independently without sampling a neighboring material at the tile edges.
export async function loadTexturePixels(response, { size, columns, count }, tileSize = size) {
  if (!response.ok) throw new Error(`House textures could not load (${response.status}).`);
  const image = await decodeImage(response);
  const canvas = document.createElement('canvas');
  try {
    const width = columns * size;
    const height = Math.max(1, Math.ceil(count / columns)) * size;
    if (image.width !== width || image.height !== height) {
      throw new Error('Texture sheet dimensions do not match the house model.');
    }
    canvas.width = columns * tileSize;
    canvas.height = Math.max(1, Math.ceil(count / columns)) * tileSize;
    const context = canvas.getContext('2d', { willReadFrequently: true });
    if (!context) throw new Error('The browser could not prepare the house textures.');
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    const bytesPerTile = tileSize * tileSize * 4;
    const pixels = new Uint8Array(bytesPerTile * Math.max(1, count));
    for (let layer = 0; layer < count; layer++) {
      const x = (layer % columns) * tileSize;
      const y = Math.floor(layer / columns) * tileSize;
      pixels.set(context.getImageData(x, y, tileSize, tileSize).data, layer * bytesPerTile);
    }
    return pixels;
  } finally {
    // Release the scratch backing store before the texture array is uploaded.
    canvas.width = canvas.height = 1;
    image.close?.();
  }
}

export function createTextureArray(pixels, { size, count }) {
  const texture = new DataArrayTexture(pixels, size, size, Math.max(1, count));
  texture.colorSpace = SRGBColorSpace;
  texture.wrapS = texture.wrapT = RepeatWrapping;
  texture.minFilter = LinearMipmapLinearFilter;
  texture.magFilter = LinearFilter;
  texture.generateMipmaps = true;
  texture.needsUpdate = true;
  return texture;
}

export async function loadMobileAtlas(response, { columns, rows, size }) {
  if (!response.ok) throw new Error(`Mobile textures could not load (${response.status}).`);
  // Preserve the file's row order, just like the desktop texture array.
  const image = await decodeImage(response);
  if (image.width !== columns * size || image.height !== rows * size) {
    image.close?.();
    throw new Error('Mobile texture dimensions do not match the house floor.');
  }
  const texture = new Texture(image);
  texture.flipY = false;
  texture.colorSpace = SRGBColorSpace;
  texture.minFilter = LinearMipmapLinearFilter;
  texture.needsUpdate = true;
  return texture;
}
