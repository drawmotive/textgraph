import { throwIfAborted } from './lifecycle.js';
import { protocolVersion } from './manifest.js';
import { decodeConfiguration, decodeImagePreparation } from './rendering.js';

// Match the native per-image and per-render encoded byte limits.
export const maxImageBytes = 4_000_000;
const maxRenderImageBytes = 4 * maxImageBytes;

async function resolveImages(paths, resolveImage, signal) {
  const totalLimitError = 'The PNG files exceed the total image size limit.';
  let remaining = maxRenderImageBytes;
  const images = [];
  const imageBytes = [];
  for (const path of new Set(paths)) {
    throwIfAborted(signal);
    try {
      if (!remaining) throw new Error(totalLimitError);
      const bytes = await resolveImage(path);
      if (!(bytes instanceof Uint8Array) || !bytes.byteLength) throw new Error('The PNG resolver did not return image bytes.');
      if (bytes.byteLength > maxImageBytes) throw new Error('The PNG file exceeds the size limit.');
      if (bytes.byteLength > remaining) {
        remaining = 0;
        throw new Error(totalLimitError);
      }
      remaining -= bytes.byteLength;
      images.push({ path, byteLength: bytes.byteLength });
      imageBytes.push(bytes);
    } catch (error) {
      images.push({ path, error: error instanceof Error && error.message ? error.message : 'The PNG file could not be resolved.' });
      imageBytes.push(undefined);
    }
  }
  throwIfAborted(signal);
  return { images, imageBytes };
}

/** Native parsing picks the references. The caller grants access and resolves only those paths. */
export function createImageRenderingExecutor(execute, render) {
  return async (request, context = {}) => {
    const { resolveImage, signal } = context;
    if (!resolveImage) return render(request, context);
    throwIfAborted(signal);
    const command = JSON.parse(request);
    let consumed = false;
    try {
      const response = execute(JSON.stringify({ protocolVersion, operation: 'prepare-images', source: command.source }));
      const paths = decodeImagePreparation(response);
      if (!paths) return response;
      if (paths.length) {
        const { images, imageBytes } = await resolveImages(paths, resolveImage, signal);
        request = JSON.stringify({ ...command, images });
        context = { ...context, imageBytes };
      }
      const result = await render(request, context);
      consumed = true;
      return result;
    } finally {
      if (!consumed) decodeConfiguration(execute(JSON.stringify({ protocolVersion, operation: 'cancel-prepare' })).json, 'image preparation cleanup');
    }
  };
}
