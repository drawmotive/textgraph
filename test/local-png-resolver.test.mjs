import assert from 'node:assert/strict';
import { mkdir, mkdtemp, rm, symlink, truncate, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';
import * as node from '@drawmotive/textgraph/node';

const png = Uint8Array.from(Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aWQAAAABJRU5ErkJggg==', 'base64'));

async function fixture(t) {
  const root = await mkdtemp(path.join(tmpdir(), 'textgraph-images-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  const directory = path.join(root, 'source');
  const images = path.join(directory, 'images');
  await mkdir(images, { recursive: true });
  await writeFile(path.join(images, 'sample.PNG'), png);
  return { root, directory, images, resolve: node.createLocalPngResolver(directory) };
}

test('local PNG resolver reads PNG bytes relative to the source directory', async t => {
  const { resolve } = await fixture(t);
  assert.deepEqual(await resolve('./images/sample.PNG'), png);
  assert.deepEqual(await resolve('unused/../images/sample.PNG'), png);
});

test('local PNG resolver reports missing files and missing source directories without exposing host paths', async t => {
  const { resolve } = await fixture(t);
  await assert.rejects(resolve('./missing.png'), { message: /PNG file.*not found/i });
  await assert.rejects(node.createLocalPngResolver()('./images/sample.PNG'), { message: /source directory/i });
});

test('local PNG resolver rejects unsupported paths and non-regular or oversized files', async t => {
  const { images, resolve } = await fixture(t);
  for (const reference of ['../other.png', '/absolute.png', 'C:/image.png', 'C:\\image.png', 'https://example.test/image.png', 'file:///image.png', './image.jpg', './image.png\0']) {
    await assert.rejects(resolve(reference), { message: /relative PNG path/i }, reference);
  }
  await mkdir(path.join(images, 'directory.png'));
  await assert.rejects(resolve('images/directory.png'), { message: /regular file/i });
  const oversized = path.join(images, 'oversized.png');
  await writeFile(oversized, '');
  await truncate(oversized, 4_000_001);
  await assert.rejects(resolve('images/oversized.png'), { message: /size limit/i });
});

test('local PNG resolver follows only links whose resolved destination stays inside the source tree', { skip: process.platform === 'win32' }, async t => {
  const { root, directory, images } = await fixture(t);
  const outside = path.join(root, 'source-external');
  await mkdir(outside);
  await writeFile(path.join(outside, 'sample.PNG'), png);
  await symlink(images, path.join(directory, 'inside'), 'dir');
  await symlink(outside, path.join(directory, 'outside'), 'dir');
  const sourceLink = path.join(root, 'source-link');
  await symlink(directory, sourceLink, 'dir');
  const resolve = node.createLocalPngResolver(sourceLink);
  assert.deepEqual(await resolve('./inside/sample.PNG'), png);
  await assert.rejects(resolve('./outside/sample.PNG'), { message: /outside the source directory/i });
});
