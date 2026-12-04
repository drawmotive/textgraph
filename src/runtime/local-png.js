import { constants } from 'node:fs';
import { open, realpath, stat } from 'node:fs/promises';
import path from 'node:path';
import { maxImageBytes } from './image-resources.js';

function within(root, target) {
  const relative = path.relative(root, target);
  return relative !== '' && relative !== '..' && !relative.startsWith('..' + path.sep) && !path.isAbsolute(relative);
}

/** Reads bounded local PNG input under a caller-selected source directory. Native validates the contents. */
export function createLocalPngResolver(directory) {
  const sourceDirectory = directory ? path.resolve(directory) : undefined;
  return async reference => {
    if (!sourceDirectory) throw new Error('Local PNG images require a source directory.');
    const invalidPath = () => new Error('Use a relative PNG path inside the source directory.');
    if (typeof reference !== 'string' || path.isAbsolute(reference) || /[\\:\u0000-\u001f\u007f]/u.test(reference) || !/\.png$/i.test(reference)) throw invalidPath();
    if (!within(sourceDirectory, path.resolve(sourceDirectory, reference))) throw invalidPath();

    const root = await realpath(sourceDirectory).catch(() => { throw new Error('The source directory is unavailable.'); });
    try {
      const target = await realpath(path.resolve(root, reference));
      if (!within(root, target)) throw new Error('The PNG file is outside the source directory.');
      const before = await stat(target, { bigint: true });
      if (!before.isFile()) throw new Error('The PNG path must refer to a regular file.');
      // Open the canonical target and verify its identity before reading any bytes.
      const file = await open(target, constants.O_RDONLY | constants.O_NOFOLLOW | constants.O_NONBLOCK);
      try {
        const info = await file.stat({ bigint: true });
        if (!info.isFile() || info.dev !== before.dev || info.ino !== before.ino) throw new Error('The PNG file changed while opening.');
        const openedPath = await realpath(process.platform === 'linux' ? '/proc/self/fd/' + file.fd : target);
        if (!within(root, openedPath)) throw new Error('The PNG file is outside the source directory.');
        const current = await stat(openedPath, { bigint: true });
        if (info.dev !== current.dev || info.ino !== current.ino) throw new Error('The PNG file changed while opening.');
        if (info.size > BigInt(maxImageBytes)) throw new Error('The PNG file exceeds the size limit.');
        const bytes = new Uint8Array(Number(info.size));
        let offset = 0;
        while (offset < bytes.length) {
          const { bytesRead } = await file.read(bytes, offset, bytes.length - offset, offset);
          if (!bytesRead) throw new Error('The PNG file changed while reading.');
          offset += bytesRead;
        }
        if ((await file.stat({ bigint: true })).size !== info.size) throw new Error('The PNG file changed while reading.');
        return bytes;
      } finally { await file.close(); }
    } catch (error) {
      // Node filesystem errors can contain absolute paths outside the source document.
      if (error.code === 'ENOENT' || error.code === 'ENOTDIR') throw new Error('The PNG file was not found.');
      if (error.code) throw new Error('The PNG file could not be read.');
      throw error;
    }
  };
}
