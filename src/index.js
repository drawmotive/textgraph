import { validateTextGraphAdapters } from './adapters.js';
import { createManagedInstance, throwIfAborted, validateAbi, waitForInitialResource } from './runtime/lifecycle.js';
import { decodeValidation, validateSignal } from './runtime/validation.js';
import { DrawMotiveError } from './runtime/errors.js';
import { normalizeFontAssets, normalizeLanguagePacks } from './runtime/language-packs.js';
import { decodeRender, decodeSvgRender, normalizeRenderOptions, normalizeSvgOptions } from './runtime/rendering.js';
import manifest from '../generated/wasm-manifest.js';
import { darkRenderingCapability, nodeImagesCapability, protocolVersion } from './runtime/manifest.js';

export { validateTextGraphAdapters } from './adapters.js';
export { DrawMotiveError } from './runtime/errors.js';
export { resolveRuntimeAssets } from './runtime/assets.js';

const freeze = value => {
  if (value && typeof value === 'object') { Object.values(value).forEach(freeze); Object.freeze(value); }
  return value;
};
export const abiManifest = freeze(structuredClone(manifest));

/** Initializes one headless TextGraph instance through the selected platform loader. */
export async function initializeTextGraph(options = {}) {
  if (!options || typeof options !== 'object') throw new DrawMotiveError('INVALID_ARGUMENT', 'Initialization options must be an object');
  for (const key of ['resolveAsset', 'fetch', 'loadRuntime']) {
    if (options[key] !== undefined && typeof options[key] !== 'function') throw new DrawMotiveError('INVALID_ARGUMENT', `${key} must be a function`);
  }
  validateSignal(options.signal);
  if (typeof options.loadRuntime !== 'function') {
    throw new TypeError('initializeTextGraph requires a loadRuntime function');
  }
  const fontAssets = normalizeFontAssets(options.fontAssets);
  const languagePacks = normalizeLanguagePacks(options.languagePacks);
  if (fontAssets.inventory && languagePacks.length) throw new DrawMotiveError('INVALID_ARGUMENT', 'A font inventory cannot be combined with language packs');
  const normalized = Object.freeze({ ...options, adapters: validateTextGraphAdapters(options.adapters), languagePacks, fontAssets });
  const runtime = await waitForInitialResource(() => options.loadRuntime(normalized), options.signal);
  await validateAbi(runtime, abiManifest.abiVersion);
  const instance = createManagedInstance([runtime]);
  const capabilities = runtime.capabilities ?? [
    ...(typeof runtime.validate === 'function' ? ['textgraph-validate-v1'] : []),
    ...(typeof runtime.execute === 'function' ? ['textgraph-render-v1'] : []),
  ];
  const info = Object.freeze({ packageName: abiManifest.packageName, packageVersion: abiManifest.packageVersion, abiVersion: runtime.abiVersion, protocolVersion, capabilities: Object.freeze([...capabilities]) });
  // Every export format uses the same operation queue and resource-preparing executor.
  const render = async (source, callOptions, normalize, decode, capability, format) => {
    if (instance.state !== 'ready') throw new DrawMotiveError('INSTANCE_DISPOSED', 'The runtime instance is disposing or disposed');
    const { request, signal, onPreview, resolveImage } = normalize(source, callOptions);
    throwIfAborted(signal);
    if (typeof runtime.execute !== 'function' || !capabilities.includes(capability)) throw new DrawMotiveError('UNSUPPORTED_CAPABILITY', `Runtime does not support ${format} rendering`);
    // Older bridges ignore additive export fields; require native support before any resource I/O.
    if (request.export.dark && !capabilities.includes(darkRenderingCapability)) throw new DrawMotiveError('UNSUPPORTED_CAPABILITY', `Runtime does not support dark rendering (${darkRenderingCapability})`);
    return instance.mutate(async () => {
      throwIfAborted(signal);
      let response;
      const context = { signal };
      if (resolveImage && capabilities.includes(nodeImagesCapability)) context.resolveImage = resolveImage;
      // Native responses pair the JSON envelope with an out-of-band image payload.
      if (onPreview) context.onPreview = nativeResponse => {
        throwIfAborted(signal);
        const preview = decode(nativeResponse);
        if (preview.success) onPreview(preview);
      };
      try { response = await runtime.execute(JSON.stringify(request), context); }
      catch (cause) {
        throwIfAborted(signal);
        if (cause instanceof DrawMotiveError || cause?.name === 'AbortError') throw cause;
        throw new DrawMotiveError('RUNTIME_FAILED', `${format} rendering could not execute`, { cause });
      }
      throwIfAborted(signal);
      return decode(response);
    });
  };
  return Object.assign(instance, {
    info,
    async renderPng(source, callOptions = {}) {
      return render(source, callOptions, normalizeRenderOptions, decodeRender, 'textgraph-render-v1', 'PNG');
    },
    async renderSvg(source, callOptions = {}) {
      return render(source, callOptions, normalizeSvgOptions, decodeSvgRender, 'textgraph-render-svg-v1', 'SVG');
    },
    async validate(source, callOptions = {}) {
      if (instance.state !== 'ready') throw new DrawMotiveError('INSTANCE_DISPOSED', 'The runtime instance is disposing or disposed');
      if (typeof source !== 'string' || !callOptions || typeof callOptions !== 'object') throw new DrawMotiveError('INVALID_ARGUMENT', 'Validation requires a source string and options object');
      validateSignal(callOptions.signal);
      throwIfAborted(callOptions.signal);
      if (typeof runtime.validate !== 'function') throw new DrawMotiveError('UNSUPPORTED_CAPABILITY', 'Runtime does not support validation');
      return instance.mutate(async () => {
        throwIfAborted(callOptions.signal);
        let response;
        try { response = await runtime.validate(source); }
        catch (cause) {
          throwIfAborted(callOptions.signal);
          if (cause?.name === 'AbortError') throw cause;
          throw new DrawMotiveError('RUNTIME_FAILED', 'Validation could not execute', { cause });
        }
        throwIfAborted(callOptions.signal);
        return decodeValidation(response);
      });
    },
  });
}
