import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { mkdir, mkdtemp, readFile, rm, stat, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { Readable } from 'node:stream';
import test from 'node:test';
import { promisify } from 'node:util';
import { PNG } from 'pngjs';

const exec = promisify(execFile);
const root = path.resolve(import.meta.dirname, '..');
const executable = path.join(root, 'scripts/textgraph.mjs');
async function fixture(t) {
  const directory = await mkdtemp(path.join(tmpdir(), 'textgraph-cli-'));
  t.after(() => rm(directory, { recursive: true, force: true }));
  const input = path.join(directory, 'diagram.textgraph');
  await writeFile(input, 'A -> B');
  return { directory, input };
}
function runtimeFixture(result) {
  const calls = [];
  let disposed = 0;
  const runtime = {
    renderPng: async (...args) => { calls.push(['png', ...args]); return result; },
    renderSvg: async (...args) => { calls.push(['svg', ...args]); return result; },
    dispose: async () => { disposed++; },
  };
  const messages = [];
  return { calls, messages, get disposed() { return disposed; },
    options: { initialize: async () => runtime, stdout: { write: value => messages.push(value) }, stderr: { write: value => messages.push(value) } },
  };
}

test('render CLI is registered and included in published files', async () => {
  const metadata = JSON.parse(await readFile(path.join(root, 'package.json'), 'utf8'));
  assert.equal(metadata.bin.textgraph, './scripts/textgraph.mjs');
  assert.ok(metadata.files.includes('scripts/textgraph.mjs'));
});

test('render CLI forwards dark and language for PNG and SVG and disposes resources', async t => {
  const { runCli } = await import('../scripts/textgraph.mjs');
  const { input, directory } = await fixture(t);
  for (const format of ['png', 'svg']) {
    const data = format === 'png' ? new Uint8Array([137, 80, 78, 71]) : '<svg/>';
    const f = runtimeFixture({ success: true, [format]: data, diagnostics: [] });
    const output = path.join(directory, `dark.${format}`);
    assert.equal(await runCli(['render', input, '--output', output, '--dark', '--language', 'ja'], f.options), 0);
    const [[actualFormat, actualSource, { resolveImage, ...options }]] = f.calls;
    assert.deepEqual([actualFormat, actualSource, options], [format, 'A -> B', { dark: true, language: 'ja' }]);
    await writeFile(path.join(directory, 'local.png'), new Uint8Array([1, 2, 3]));
    assert.deepEqual(await resolveImage('./local.png'), new Uint8Array([1, 2, 3]));
    assert.deepEqual(await readFile(output), Buffer.from(data));
    assert.equal(f.disposed, 1);
  }
});

test('render CLI reads explicit standard input and leaves light options at SDK defaults', async t => {
  const { runCli } = await import('../scripts/textgraph.mjs');
  const { directory } = await fixture(t);
  const f = runtimeFixture({ success: true, svg: '<svg/>', diagnostics: [] });
  const output = path.join(directory, 'stdin.SVG');
  const text = Buffer.from('A: 日本語');
  assert.equal(await runCli(['render', '-', '-o', output], { ...f.options, stdin: Readable.from([text.subarray(0, 4), text.subarray(4)]) }), 0);
  const [[format, source, { resolveImage, ...options }]] = f.calls;
  assert.deepEqual([format, source, options], ['svg', 'A: 日本語', {}]);
  await assert.rejects(resolveImage('./local.png'), { message: /source directory/i });
  assert.equal(await readFile(output, 'utf8'), '<svg/>');
  assert.equal(f.disposed, 1);
});

test('render CLI rejects invalid arguments before starting the runtime', async t => {
  const { runCli } = await import('../scripts/textgraph.mjs');
  const { input, directory } = await fixture(t);
  let loads = 0;
  for (const args of [[], ['validate', input], ['render'], ['render', input],
    ['render', input, '--output', path.join(directory, 'invalid.txt')],
    ['render', input, '--output', path.join(directory, 'out.png'), '--unknown'],
    ['render', input, '--output', path.join(directory, 'out.png'), '--dark=false'],
    ['render', input, '--output', path.join(directory, 'out.png'), '--dark', 'false'],
    ['render', input, 'extra', '--output', path.join(directory, 'out.png')]]) {
    await assert.rejects(runCli(args, { initialize: async () => { loads++; throw new Error('Unexpected initialization'); } }));
  }
  assert.equal(loads, 0);
});

test('render CLI reports diagnostics and does not overwrite output on failed rendering', async t => {
  const { runCli } = await import('../scripts/textgraph.mjs');
  const { input, directory } = await fixture(t);
  const f = runtimeFixture({ success: false, diagnostics: [
    { severity: 'error', stage: 'layout', code: 'TG_LAYOUT_ERROR', message: 'Could not route this connection.', location: { line: 2, column: 0 } },
    { severity: 'warning', stage: 'font', code: 'TG_FONT_MISSING_GLYPH', message: 'A character could not be displayed.' },
  ] });
  const output = path.join(directory, 'existing.png');
  await writeFile(output, 'existing image');
  assert.equal(await runCli(['render', input, '-o', output], f.options), 1);
  assert.equal(await readFile(output, 'utf8'), 'existing image');
  assert.deepEqual(f.messages, [
    input + ':3:1: error: TG_LAYOUT_ERROR: Could not route this connection.\n',
    'warning: TG_FONT_MISSING_GLYPH: A character could not be displayed.\n',
  ]);
  assert.equal(f.disposed, 1);
});

test('render CLI names standard input in located diagnostics', async t => {
  const { runCli } = await import('../scripts/textgraph.mjs');
  const { directory } = await fixture(t);
  const f = runtimeFixture({ success: false, diagnostics: [
    { severity: 'error', stage: 'parse', code: 'TG_PARSE_ERROR', message: 'Expected a node.', location: { line: 0, column: 4 } },
  ] });
  assert.equal(await runCli(['render', '-', '-o', path.join(directory, 'invalid.svg')], {
    ...f.options, stdin: Readable.from(['A ->']),
  }), 1);
  assert.deepEqual(f.messages, ['<stdin>:1:5: error: TG_PARSE_ERROR: Expected a node.\n']);
});

test('render CLI disposes runtime after execution and output failures', async t => {
  const { runCli } = await import('../scripts/textgraph.mjs');
  const { input, directory } = await fixture(t);
  let disposed = 0;
  const failure = new Error('Render failed');
  await assert.rejects(runCli(['render', input, '-o', path.join(directory, 'out.png')], { initialize: async () => ({
    renderPng: async () => { throw failure; }, dispose: async () => { disposed++; },
  }) }), failure);
  assert.equal(disposed, 1);
  const f = runtimeFixture({ success: true, png: new Uint8Array([137]), diagnostics: [] });
  await assert.rejects(runCli(['render', input, '-o', path.join(directory, 'missing', 'out.png')], f.options), { code: 'ENOENT' });
  assert.equal(f.disposed, 1);
});

test('render CLI writes actual PNG and SVG with the bundled runtime', async t => {
  const { input, directory } = await fixture(t);
  for (const format of ['png', 'svg']) {
    const output = path.join(directory, `actual.${format}`);
    const result = await exec(process.execPath, [executable, 'render', input, '--output', output], { cwd: directory, timeout: 30000 });
    assert.match(result.stdout, /Saved/);
    const bytes = await readFile(output);
    if (format === 'png') assert.deepEqual([...bytes.slice(0, 8)], [137, 80, 78, 71, 13, 10, 26, 10]);
    else assert.ok(bytes.toString('utf8').includes('xmlns="http://www.w3.org/2000/svg"'));
  }
});

test('render CLI help and diagnostics use meaningful process exit codes', async t => {
  const { directory } = await fixture(t);
  const help = await exec(process.execPath, [executable, '--help'], { cwd: directory });
  assert.match(help.stdout, /textgraph render <input> --output <file>.*--dark/);
  const input = path.join(directory, 'invalid.textgraph');
  const output = path.join(directory, 'invalid.png');
  await writeFile(input, 'A ->');
  await assert.rejects(exec(process.execPath, [executable, 'render', input, '-o', output], { cwd: directory, timeout: 30000 }), error => {
    assert.equal(error.code, 1);
    assert.match(error.stderr, /TG_/);
    return true;
  });
  await assert.rejects(stat(output), { code: 'ENOENT' });
});


test('render CLI includes local node pixels in PNG and SVG',
  { skip: !process.env.DRAWMOTIVE_TEXTGRAPH_RUNTIME, timeout: 60000 }, async t => {
    const { input, directory } = await fixture(t);
    const imagePath = path.join(directory, 'images', 'green.png');
    const color = [17, 177, 71, 255];
    const picture = new PNG({ width: 4, height: 2 });
    picture.data.fill(Buffer.from(color));
    await mkdir(path.dirname(imagePath));
    await writeFile(imagePath, PNG.sync.write(picture));
    await writeFile(input, 'A(./images/green.png): Local PNG\nB(fill success): Styled\nA -> B');

    const png = path.join(directory, 'local.png');
    const svg = path.join(directory, 'local.svg');
    for (const output of [png, svg]) await exec(process.execPath, [executable, 'render', input, '-o', output], { cwd: tmpdir(), timeout: 30000 });
    const rendered = PNG.sync.read(await readFile(png));
    let left = rendered.width, right = 0, top = rendered.height, bottom = 0;
    for (let y = 0; y < rendered.height; y++) {
      for (let x = 0; x < rendered.width; x++) {
        const offset = (y * rendered.width + x) * 4;
        if (color.every((channel, index) => rendered.data[offset + index] === channel)) {
          left = Math.min(left, x); right = Math.max(right, x);
          top = Math.min(top, y); bottom = Math.max(bottom, y);
        }
      }
    }
    assert.ok(right - left > 200 && bottom - top > 100, 'The rendered PNG contains the node image');
    assert.ok(Math.abs((right - left + 1) / (bottom - top + 1) - 2) < 0.1, 'The node image retains its aspect ratio');
    const embedded = /<image\b[^>]*data:image\/png;base64,([^"]+)"/.exec(await readFile(svg, 'utf8'));
    assert.ok(embedded, 'The SVG embeds the PNG without a filesystem reference');
    assert.deepEqual([...PNG.sync.read(Buffer.from(embedded[1], 'base64')).data.subarray(0, 4)], color);
  });

test('render CLI reports located failures for missing or invalid local PNGs and stdin without a directory',
  { skip: !process.env.DRAWMOTIVE_TEXTGRAPH_RUNTIME, timeout: 60000 }, async t => {
    const { input, directory } = await fixture(t);
    const source = '\nA(./image.png): Local PNG';
    await writeFile(input, source);
    const { runCli } = await import('../scripts/textgraph.mjs');
    const output = path.join(directory, 'local.png');
    const messages = [];
    const options = { stderr: { write: message => messages.push(message) } };
    assert.equal(await runCli(['render', input, '-o', output], options), 1);
    assert.ok(messages[0].startsWith(input + ':2:'), messages[0]);
    assert.match(messages.pop(), /PNG file.*not found/i);
    await writeFile(path.join(directory, 'image.png'), 'not a PNG');
    assert.equal(await runCli(['render', input, '-o', output], options), 1);
    assert.ok(messages[0].startsWith(input + ':2:'), messages[0]);
    assert.match(messages.pop(), /PNG/i);
    assert.equal(await runCli(['render', '-', '-o', output], { ...options, stdin: Readable.from([source]) }), 1);
    assert.match(messages.pop(), /^<stdin>:2:\d+:.*source directory/i);
    await assert.rejects(stat(output), { code: 'ENOENT' });
  });
