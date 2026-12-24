# Changelog

## 0.3.7

- TextGraph now reuses geometry and skips unrelated obstacles when routing connections.
- In a native .NET Release JIT benchmark, 1,242 sequential layouts took 3.334 seconds, down from 97.313 seconds with the 0.3.6 engine (29.19× faster). Each figure is the best of three complete runs without reusing completed layouts. WebAssembly and end-to-end rendering times vary by diagram and host.
- Some diagrams place nodes or route connections differently. Regenerate snapshots when upgrading if you compare rendered images pixel by pixel.

## 0.3.5

- Include source locations in compiler and CLI diagnostics when available, and explain specific layout and export failures.
- Support shared split font inventories and display a fallback preview while preferred font packs load.

## 0.3.4

- Breaking: protocol 2. Fonts and rendered images cross the WASM boundary through
  native memory views instead of base64 or escaped JSON, lowering the permanent
  WASM memory peak and removing encode/parse work on both sides.
- Breaking: `renderPng` always returns `png` as a `Uint8Array`; the `encoding`
  option is removed. The React component displays PNGs through Blob URLs.
- Breaking: custom `loadRuntime` adapters return `{ json, png?, svg? }` from
  `execute` and pass the same shape to `onPreview`.

## 0.2.2-alpha.3

- Add renderSvg with logical dimensions, vector viewBox and the same production
  compiler/font pipeline as PNG.
- Advertise textgraph-render-svg-v1; preserve existing PNG behavior and reject
  unsupported runtimes/options before execution.


## 0.2.2-alpha.2 — 2026-09-25

- Normalize backward connections by their directed flow during layout while retaining public endpoint and arrow semantics.
- Fix rendering when backward connections share a graph with bidirectional or undirected relations.
- Add bundled-runtime regressions for mixed connections in both layout axes and disconnected graphs.

## 0.2.2-alpha.1 — 2026-09-25

- Load Chinese, Japanese and emoji fonts only when their glyphs are needed, before native measurement.
- Support the optional offline font package, deployed font catalogs and staging fallback with existing caching.
- Include the current native layout and rendering fixes.

## 0.2.1 — 2026-09-15

- Default React PNG rendering to scale 1, matching the base SDK and native renderer; explicit higher scales remain supported.
- Preserve logical display dimensions when `maxWidth` limits raster resolution, while respecting explicit React image dimensions.
- Retain native source provenance `f5a5e5d027072d1faa79ac9b25d5899d1380fdfd`.

## 0.2.0 — 2026-09-13

- Include parser and inline-group fixes from the verified native source commit.
- Add the optional `/react` entry with DSL-to-image components and shared runtime ownership.
- Add `textgraph-copy-assets` for browser and Worker deployments.
- Add runnable browser, React/Vite, Worker, and Node samples tested against an installed npm tarball.

## 0.1.0-alpha.1

- Render TextGraph diagrams as PNG bytes or base64.
- Configure output scale, padding, and maximum width.
- Validate diagram source with structured diagnostics.
- Run in Node.js, browsers, and Web Workers.
- Include Noto Sans and Fuzzy Bubbles fonts with the default theme.
